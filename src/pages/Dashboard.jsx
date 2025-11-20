import React, { useState, useEffect } from 'react';
import { AlertTriangle, TrendingUp, Zap, Leaf, Users, Clock, Trash2, TreePine, Activity, RefreshCw } from 'lucide-react';
import KPICard from '../components/Dashboard/KPICard';
import TrendChart from '../components/Dashboard/TrendChart';
import UnitsMap from '../components/Dashboard/UnitsMap';
import UnitsTable from '../components/Dashboard/UnitsTable';
import { summaryMetrics, trendData, bioboxUnits, alerts } from '../data/mockData';

const Dashboard = ({ onUnitClick }) => {
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setLastUpdate(new Date());
    setTimeout(() => setLoading(false), 1000);
  };

  const kpiData = [
    {
      title: 'Sampah Terpilah',
      value: summaryMetrics.totalWasteProcessed,
      unit: 'kg',
      icon: Trash2,
      trend: 'up',
      trendValue: 12.5,
      color: 'blue'
    },
    {
      title: 'Organik Terolah',
      value: summaryMetrics.totalOrganicProcessed,
      unit: 'kg',
      icon: Leaf,
      trend: 'up',
      trendValue: 8.3,
      color: 'green'
    },
    {
      title: 'Energi Hari Ini',
      value: (summaryMetrics.totalEnergyGenerated / 1000).toFixed(1),
      unit: 'kWh',
      icon: Zap,
      trend: 'up',
      trendValue: 15.2,
      color: 'orange'
    },
    {
      title: 'Emisi Dihindari',
      value: summaryMetrics.totalCO2Avoided,
      unit: 'kg CO₂e',
      icon: TreePine,
      trend: 'up',
      trendValue: 9.7,
      color: 'primary'
    },
    {
      title: 'Kontaminasi Rata-rata',
      value: summaryMetrics.averageContamination,
      unit: '%',
      icon: AlertTriangle,
      trend: 'down',
      trendValue: 2.1,
      color: summaryMetrics.averageContamination > 12 ? 'red' : 'green'
    },
    {
      title: 'Uptime Sistem',
      value: summaryMetrics.averageUptime,
      unit: '%',
      icon: Activity,
      trend: 'up',
      trendValue: 1.8,
      color: 'purple'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard BioBox X</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Monitoring real-time sistem waste-to-energy
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm text-gray-600 dark:text-gray-400">Update terakhir</p>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {lastUpdate.toLocaleTimeString('id-ID')}
            </p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="p-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white transition-colors duration-200 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {kpiData.map((kpi, index) => (
          <KPICard
            key={index}
            title={kpi.title}
            value={kpi.value}
            unit={kpi.unit}
            icon={kpi.icon}
            trend={kpi.trend}
            trendValue={kpi.trendValue}
            color={kpi.color}
            loading={loading}
          />
        ))}
      </div>

      {/* Charts and Map Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Chart */}
        <TrendChart 
          data={trendData} 
          title="Tren Energi & Sampah (30 Hari)"
          height={350}
        />

        {/* Units Map */}
        <UnitsMap 
          units={bioboxUnits}
          onUnitClick={onUnitClick}
        />
      </div>

      {/* Recent Alerts */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifikasi Terbaru</h3>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {alerts.length} notifikasi
          </span>
        </div>
        <div className="space-y-3">
          {alerts.slice(0, 3).map((alert) => {
            const unit = bioboxUnits.find(u => u.id === alert.unitId);
            return (
              <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  alert.severity === 'high' ? 'bg-red-500' :
                  alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                      {unit?.name || alert.unitId}
                    </h4>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(alert.timestamp).toLocaleTimeString('id-ID')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {alert.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        {alerts.length > 3 && (
          <div className="mt-4 text-center">
            <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
              Lihat Semua Notifikasi
            </button>
          </div>
        )}
      </div>

      {/* Units Table */}
      <UnitsTable 
        units={bioboxUnits}
        onUnitClick={onUnitClick}
      />

      {/* System Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
            <Activity className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {summaryMetrics.activeUnits}/{summaryMetrics.totalUnits}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Unit Aktif</p>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
            <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {summaryMetrics.warningUnits}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Unit Peringatan</p>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
            <RefreshCw className="w-6 h-6 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {summaryMetrics.offlineUnits}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Unit Offline</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;