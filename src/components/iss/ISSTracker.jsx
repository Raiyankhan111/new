import React from 'react';
import ISSMap from './ISSMap';
import AstronautsList from './AstronautsList';
import ISSSpeedChart from '../../charts/ISSSpeedChart';
import { Activity, MapPin, Navigation, RefreshCw, Satellite } from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, unit, colorClass }) => (
  <div className="card p-4 flex items-center gap-4">
    <div className={`p-3 rounded-xl ${colorClass}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</p>
      <div className="flex items-baseline gap-1">
        <h3 className="text-2xl font-bold">{value}</h3>
        {unit && <span className="text-sm font-medium text-gray-500">{unit}</span>}
      </div>
    </div>
  </div>
);

const ISSTracker = ({ issData }) => {
  const { currentPosition, currentSpeed, locationName, astronauts, speedHistory, manualRefresh, loading } = issData;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Satellite className="w-8 h-8 text-blue-500" />
            ISS Live Tracker
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Real-time telemetry and positioning data</p>
        </div>
        <button 
          onClick={manualRefresh}
          disabled={loading}
          className="btn bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={Activity} 
          title="Current Speed" 
          value={currentSpeed ? currentSpeed.toLocaleString() : '--'} 
          unit="km/h"
          colorClass="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
        />
        <StatCard 
          icon={Navigation} 
          title="Latitude" 
          value={currentPosition ? currentPosition.lat.toFixed(4) : '--'} 
          unit="°"
          colorClass="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
        />
        <StatCard 
          icon={Navigation} 
          title="Longitude" 
          value={currentPosition ? currentPosition.lng.toFixed(4) : '--'} 
          unit="°"
          colorClass="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
        />
        <StatCard 
          icon={MapPin} 
          title="Nearest Location" 
          value={locationName} 
          colorClass="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <ISSMap currentPosition={currentPosition} positions={issData.positions} />
          <div className="card p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-500" />
              Speed History (Last 30 updates)
            </h3>
            {speedHistory.length > 0 ? (
              <ISSSpeedChart data={speedHistory} />
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-500 text-sm animate-pulse">
                Collecting telemetry data...
              </div>
            )}
          </div>
        </div>
        <div className="lg:col-span-1">
          <AstronautsList astronauts={astronauts} />
        </div>
      </div>
    </div>
  );
};

export default ISSTracker;
