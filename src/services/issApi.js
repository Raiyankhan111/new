import axios from 'axios';

const ISS_NOW_URL = 'http://api.open-notify.org/iss-now.json';
const ASTROS_URL = 'http://api.open-notify.org/astros.json';

// Fetch ISS current position
export const fetchISSPosition = async () => {
  try {
    const response = await axios.get(ISS_NOW_URL);
    if (response.data && response.data.iss_position) {
      return {
        lat: parseFloat(response.data.iss_position.latitude),
        lng: parseFloat(response.data.iss_position.longitude),
        timestamp: response.data.timestamp,
      };
    }
    throw new Error('Invalid ISS position data');
  } catch (error) {
    console.error('Error fetching ISS position:', error);
    throw error;
  }
};

// Fetch Astronauts currently in space
export const fetchAstronauts = async () => {
  try {
    const response = await axios.get(ASTROS_URL);
    if (response.data && response.data.people) {
      return response.data;
    }
    throw new Error('Invalid astronauts data');
  } catch (error) {
    console.error('Error fetching astronauts:', error);
    throw error;
  }
};

// Reverse Geocoding using BigDataCloud free client-side API
export const fetchLocationName = async (lat, lng) => {
  try {
    const response = await axios.get(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`);
    
    if (response.data) {
       // BigDataCloud gives city, locality, country, or principalSubdivision
       const locationName = response.data.city || response.data.locality || response.data.principalSubdivision || response.data.countryName;
       if (locationName) return locationName;
       
       return "Over Ocean";
    }
    return "Unknown";
  } catch (error) {
    console.error('Error fetching location name:', error);
    return "Unknown";
  }
};
