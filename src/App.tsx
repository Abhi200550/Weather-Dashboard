import React, { useState } from 'react';
import { Cloud, MapPin, Thermometer, ChevronDown } from 'lucide-react';

function App() {
  const [location, setLocation] = useState('New York, USA');
  const locations = [
    'New York, USA',
    'London, UK',
    'Tokyo, Japan',
    'Paris, France',
    'Sydney, Australia'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-sm w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
        <div className="relative p-6">
          {/* Location Selector */}
          <div className="relative mb-8">
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-5 h-5" />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="text-lg font-medium bg-transparent appearance-none cursor-pointer pr-8 focus:outline-none"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-0 pointer-events-none" />
            </div>
          </div>

          {/* Temperature and Condition */}
          <div className="flex items-center justify-between">
            <div className="flex items-start">
              <Thermometer className="w-8 h-8 text-red-500 mr-2" />
              <div className="flex items-start">
                <span className="text-6xl font-bold text-gray-800">24</span>
                <span className="text-2xl font-semibold text-gray-600 mt-1">°C</span>
              </div>
            </div>
            <Cloud className="w-16 h-16 text-gray-600" />
          </div>

          {/* Weather Description */}
          <div className="mt-6">
            <h2 className="text-2xl font-semibold text-gray-800">Partly Cloudy</h2>
            <p className="text-gray-600 mt-1">A mix of clouds and sun</p>
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-gray-500">Humidity</p>
                <p className="text-xl font-semibold text-gray-800">65%</p>
              </div>
              <div className="text-center">
                <p className="text-gray-500">Wind</p>
                <p className="text-xl font-semibold text-gray-800">12 km/h</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;