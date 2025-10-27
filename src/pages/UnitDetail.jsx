import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Zap, 
  Thermometer, 
  Droplets, 
  Wind,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { generateHourlyData } from '../data/mockData';

const UnitDetail = ({ unit, onBack }) => {
  const [hourlyData, setHourlyData] = useState([]);
  const [selectedMetric, setSelectedMetric] = useState('energy');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (unit) {
      setLoading(true);
      // Simulate data loading
      setTimeout(() => {
        setHourlyData(generateHourlyData(unit.id));
        setLoading(false);
      }, 500);
    }
  }, [unit]);

  if (!unit) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500 dark:text-gray-400">Unit tidak ditemukan</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-600 dark:text-green-400';
      case 'warning':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'offline':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'offline':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default:
        return <CheckCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  const metrics = [
    { key: 'energy', label: 'Energi (Wh)', color: '#2E7D32' },
    { key: 'waste', label: 'Sampah (kg)', color: '#1976D2' },
    { key: 'temperature', label: 'Suhu (°C)', color: '#F57C00' },
    { key: 'ph', label: 'pH Level', color: '#7B1FA2' }
  ];

  const sensorData = [
    {
      name: 'Sensor Suhu',
      value: hourlyData.length ? hourlyData[hourlyData.length - 1].temperature : 0,
      unit: '°C',
      status: 'normal',
      icon: Thermometer,
      range: '30-45°C'
    },
    {
      name: 'Sensor pH',
      value: hourlyData.length ? hourlyData[hourlyData.length - 1].ph : 0,
      unit: '',
      status: 'normal',
      icon: Droplets,
      range: '6.5-8.0'
    },
    {
      name: 'Sensor Gas',
      value: unit.metrics.gasLevel,
      unit: '',
      status: unit.metrics.gasLevel === 'safe' ? 'normal' : 'warning',
      icon: Wind,
      range: 'Safe Level'
    },
    {
      name: 'Uptime',
      value: unit.metrics.uptime,
      unit: '%',
      status: unit.metrics.uptime > 95 ? 'normal' : 'warning',
      icon: Clock,
      range: '>95%'
    }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const metric = metrics.find(m => m.key === selectedMetric);
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
            Jam {label}
          </p>
          <p className="text-sm" style={{ color: payload[0].color }}>
            {metric?.label}: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{unit.name}</h1>
            <div className="flex items-center space-x-1">
              {getStatusIcon(unit.status)}
              <span className={`text-sm font-medium ${getStatusColor(unit.status)}`}>
                {unit.status === 'active' ? 'Aktif' : 
                 unit.status === 'warning' ? 'Peringatan' : 'Offline'}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{unit.location}</span>
            </div>
            <span>•</span>
            <span>ID: {unit.id}</span>
            <span>•</span>
            <span>Kapasitas: {unit.capacity} kg/hari</span>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card text-center">
          <Zap className="w-8 h-8 text-orange-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {unit.metrics.energyGenerated.toLocaleString('id-ID')}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Wh Hari Ini</p>
        </div>

        <div className="card text-center">
          <Thermometer className="w-8 h-8 text-red-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {hourlyData.length ? hourlyData[hourlyData.length - 1].temperature : 0}°C
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Suhu Saat Ini</p>
        </div>

        <div className="card text-center">
          <Droplets className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {unit.metrics.contamination}%
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Kontaminasi</p>
        </div>

        <div className="card text-center">
          <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {unit.metrics.uptime}%
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Uptime</p>
        </div>
      </div>

      {/* Hourly Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Data Harian (24 Jam)</h3>
          <div className="flex space-x-2">
            {metrics.map((metric) => (
              <button
                key={metric.key}
                onClick={() => setSelectedMetric(metric.key)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedMetric === metric.key
                    ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'
                }`}
              >
                {metric.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="time" 
                  className="text-xs"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  className="text-xs"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey={selectedMetric}
                  stroke={metrics.find(m => m.key === selectedMetric)?.color}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Sensor Status */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Status Sensor</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sensorData.map((sensor, index) => {
            const Icon = sensor.icon;
            return (
              <div key={index} className="p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-5 h-5 ${
                    sensor.status === 'normal' ? 'text-green-600' : 'text-yellow-600'
                  }`} />
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    sensor.status === 'normal' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    {sensor.status === 'normal' ? 'Normal' : 'Peringatan'}
                  </span>
                </div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">{sensor.name}</h4>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {sensor.value}{sensor.unit}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Range: {sensor.range}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Aktivitas Terbaru</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Proses biodigester berjalan normal
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">2 menit lalu</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Energi berhasil disimpan ke grid
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">15 menit lalu</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Maintenance terjadwal dalam 2 hari
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">1 jam lalu</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitDetail;