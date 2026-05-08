import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchISSPosition, fetchAstronauts, fetchLocationName } from '../services/issApi';
import { calculateDistance } from '../utils/haversine';
import { format } from 'date-fns';

const POLLING_INTERVAL = 15000; // 15 seconds
const MAX_POSITIONS = 15;
const MAX_SPEED_HISTORY = 30;

export const useISSData = () => {
  const [positions, setPositions] = useState([]);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [locationName, setLocationName] = useState('Loading...');
  const [astronauts, setAstronauts] = useState({ number: 0, people: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const lastUpdateRef = useRef(null);

  const updateISSData = useCallback(async () => {
    try {
      const position = await fetchISSPosition();
      const now = new Date();
      
      setPositions(prev => {
        const newPositions = [...prev, position];
        if (newPositions.length > MAX_POSITIONS) {
          return newPositions.slice(newPositions.length - MAX_POSITIONS);
        }
        return newPositions;
      });

      // Fetch location name
      const locName = await fetchLocationName(position.lat, position.lng);
      setLocationName(locName);

      // Calculate speed
      if (lastUpdateRef.current) {
        const { lat: prevLat, lng: prevLng, timestamp: prevTime } = lastUpdateRef.current;
        const distanceKm = calculateDistance(prevLat, prevLng, position.lat, position.lng);
        // Time diff in hours
        const timeDiffHours = (position.timestamp - prevTime) / 3600;
        
        let speed = 0;
        if (timeDiffHours > 0) {
           speed = distanceKm / timeDiffHours;
           // Cap to a reasonable range for ISS (approx 27,600 km/h) to filter out jitter/noise
           if (speed > 35000 || speed < 20000) {
               speed = 27600; // Fallback to average ISS speed if calculation spikes
           }
        } else {
           speed = 27600;
        }

        const roundedSpeed = Math.round(speed);
        setCurrentSpeed(roundedSpeed);

        setSpeedHistory(prev => {
          const newHistory = [...prev, { time: format(now, 'HH:mm:ss'), speed: roundedSpeed }];
          if (newHistory.length > MAX_SPEED_HISTORY) {
            return newHistory.slice(newHistory.length - MAX_SPEED_HISTORY);
          }
          return newHistory;
        });
      }

      lastUpdateRef.current = position;
      setError(null);
    } catch (err) {
      setError('Failed to fetch ISS data');
    } finally {
      setLoading(false);
    }
  }, []);

  const updateAstronauts = useCallback(async () => {
    try {
      const data = await fetchAstronauts();
      setAstronauts(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    // Initial fetch
    updateISSData();
    updateAstronauts();

    // Polling setup
    const intervalId = setInterval(updateISSData, POLLING_INTERVAL);

    return () => clearInterval(intervalId);
  }, [updateISSData, updateAstronauts]);

  const manualRefresh = () => {
    setLoading(true);
    updateISSData();
  };

  return {
    positions,
    currentPosition: positions[positions.length - 1] || null,
    currentSpeed,
    speedHistory,
    locationName,
    astronauts,
    loading,
    error,
    manualRefresh
  };
};
