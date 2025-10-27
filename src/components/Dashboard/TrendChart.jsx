import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Calendar, TrendingUp } from 'lucide-react';

const TrendChart = ({ data, title = "Tren 30 Hari Terakhir", height = 300 }) => {
  const [activeMetric, setActiveMetric] = useState('energy');

  const metrics = [
    { key: 'energy', label: 'Energi (Wh)', color: '#2E7D32', unit: 'Wh' },
    { key: 'waste', label: 'Sampah (kg)', color: '#1976D2', unit: 'kg' },
    { key: 'co2Avoided', label: 'CO₂ Dihindari (kg)', color: '#388E3C', unit: 'kg' },
    { key: 'efficiency', label: 'Efisiensi (%)', color: '#F57C00', unit: '%' }
  ];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { 
      day: '2-digit', 
      month: 'short' 
    });
  };

  const formatValue = (value, unit) => {
    if (unit === '%') return `${value}%`;
    return `${value.toLocaleString('id-ID')} ${unit}`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
            {formatDate(label)}
          </p>
          {payload.map((entry, index) => {
            const metric = metrics.find(m => m.key === entry.dataKey);
            return (
              <p key={index} className="text-sm" style={{ color: entry.color }}>
                {metric?.label}: {formatValue(entry.value, metric?.unit)}
              </p>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {data?.length ? `${data.length} hari` : '30 hari'}
          </span>
        </div>
      </div>

      {/* Metric Selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        {metrics.map((metric) => (
          <button
            key={metric.key}
            onClick={() => setActiveMetric(metric.key)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
              activeMetric === metric.key
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'
            }`}
          >
            {metric.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatDate}
              className="text-xs"
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              className="text-xs"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => {
                const metric = metrics.find(m => m.key === activeMetric);
                if (metric?.unit === '%') return `${value}%`;
                if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
                return value;
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey={activeMetric}
              stroke={metrics.find(m => m.key === activeMetric)?.color}
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
              className="drop-shadow-sm"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        {metrics.map((metric) => {
          const values = data?.map(d => d[metric.key]) || [];
          const avg = values.length ? (values.reduce((a, b) => a + b, 0) / values.length) : 0;
          const max = values.length ? Math.max(...values) : 0;
          
          return (
            <div key={metric.key} className="text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">{metric.label}</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Rata-rata: {formatValue(Math.round(avg), metric.unit)}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Maks: {formatValue(max, metric.unit)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrendChart;