import React, { useState } from 'react';
import { MapPin, Zap, AlertTriangle, XCircle, Info } from 'lucide-react';

const UnitsMap = ({ units, onUnitClick }) => {
  const [selectedUnit, setSelectedUnit] = useState(null);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <Zap className="w-4 h-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'offline':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <MapPin className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-500 border-green-600';
      case 'warning':
        return 'bg-yellow-500 border-yellow-600';
      case 'offline':
        return 'bg-red-500 border-red-600';
      default:
        return 'bg-gray-500 border-gray-600';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Aktif';
      case 'warning':
        return 'Peringatan';
      case 'offline':
        return 'Offline';
      default:
        return 'Tidak Diketahui';
    }
  };

  // Simplified map representation using a grid layout
  const locations = [
    { id: 'jakarta', name: 'Jakarta', x: 50, y: 40 },
    { id: 'bogor', name: 'Bogor', x: 55, y: 60 },
    { id: 'depok', name: 'Depok', x: 52, y: 50 },
    { id: 'tangerang', name: 'Tangerang', x: 35, y: 45 },
    { id: 'bekasi', name: 'Bekasi', x: 70, y: 35 }
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Peta Unit BioBox</h3>
        </div>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">Aktif</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">Peringatan</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">Offline</span>
          </div>
        </div>
      </div>

      {/* Simplified Map */}
      <div className="relative bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-lg h-80 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Location markers */}
        {locations.map((location) => {
          const locationUnits = units.filter(unit => unit.location === location.name);
          
          return (
            <div key={location.id} className="absolute transform -translate-x-1/2 -translate-y-1/2"
                 style={{ left: `${location.x}%`, top: `${location.y}%` }}>
              
              {/* Location label */}
              <div className="mb-2 text-center">
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-sm">
                  {location.name}
                </span>
              </div>

              {/* Units for this location */}
              <div className="flex flex-wrap gap-1 justify-center max-w-20">
                {locationUnits.map((unit, index) => (
                  <button
                    key={unit.id}
                    onClick={() => {
                      setSelectedUnit(unit);
                      onUnitClick?.(unit);
                    }}
                    className={`w-6 h-6 rounded-full border-2 ${getStatusColor(unit.status)} 
                               hover:scale-110 transition-transform duration-200 shadow-sm
                               ${selectedUnit?.id === unit.id ? 'ring-2 ring-primary-500' : ''}`}
                    title={`${unit.name} - ${getStatusText(unit.status)}`}
                  >
                    <span className="sr-only">{unit.name}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        {/* Info panel */}
        <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2 mb-2">
            <Info className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">Jabodetabek</span>
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
            <div>Total Unit: {units.length}</div>
            <div>Aktif: {units.filter(u => u.status === 'active').length}</div>
            <div>Peringatan: {units.filter(u => u.status === 'warning').length}</div>
            <div>Offline: {units.filter(u => u.status === 'offline').length}</div>
          </div>
        </div>
      </div>

      {/* Selected Unit Info */}
      {selectedUnit && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-gray-900 dark:text-white">{selectedUnit.name}</h4>
            <div className="flex items-center space-x-1">
              {getStatusIcon(selectedUnit.status)}
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {getStatusText(selectedUnit.status)}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Kapasitas:</span>
              <p className="font-medium text-gray-900 dark:text-white">{selectedUnit.capacity} kg/hari</p>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Energi:</span>
              <p className="font-medium text-gray-900 dark:text-white">{selectedUnit.metrics.energyGenerated} Wh</p>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Kontaminasi:</span>
              <p className="font-medium text-gray-900 dark:text-white">{selectedUnit.metrics.contamination}%</p>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Uptime:</span>
              <p className="font-medium text-gray-900 dark:text-white">{selectedUnit.metrics.uptime}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UnitsMap;