import React, { useState } from 'react';
import { 
  Download, 
  Calendar, 
  Zap, 
  Leaf, 
  TrendingUp, 
  BarChart3,
  FileText,
  Globe
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { summaryMetrics, trendData } from '../data/mockData';

const ESGReport = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [loading, setLoading] = useState(false);

  // Mock ESG data
  const esgMetrics = {
    totalEnergy: 45680, // kWh
    methaneConverted: 2340, // m³
    co2Avoided: 8920, // kg CO2e
    wasteProcessed: 12450, // kg
    organicWaste: 9860, // kg
    energyEfficiency: 87.5, // %
    carbonFootprint: -8920, // negative means carbon negative
    waterSaved: 1250, // liters
    soilImprovement: 450 // kg compost
  };

  const monthlyData = [
    { month: 'Jan', energy: 3200, waste: 890, co2: 650 },
    { month: 'Feb', energy: 3800, waste: 1020, co2: 780 },
    { month: 'Mar', energy: 4200, waste: 1150, co2: 850 },
    { month: 'Apr', energy: 3900, waste: 1080, co2: 790 },
    { month: 'Mei', energy: 4500, waste: 1200, co2: 920 },
    { month: 'Jun', energy: 4100, waste: 1100, co2: 840 }
  ];

  const impactData = [
    { name: 'Energi Terbarukan', value: 65, color: '#2E7D32' },
    { name: 'Pengurangan Emisi', value: 25, color: '#1976D2' },
    { name: 'Pengelolaan Limbah', value: 10, color: '#F57C00' }
  ];

  const downloadCSV = (type) => {
    setLoading(true);
    
    // Simulate download delay
    setTimeout(() => {
      let csvContent = '';
      let filename = '';

      switch (type) {
        case 'energy':
          csvContent = 'Bulan,Energi (kWh),Sampah (kg),CO2 Dihindari (kg)\n';
          monthlyData.forEach(row => {
            csvContent += `${row.month},${row.energy},${row.waste},${row.co2}\n`;
          });
          filename = 'biobox-energy-report.csv';
          break;
        
        case 'esg':
          csvContent = 'Metrik,Nilai,Unit\n';
          csvContent += `Total Energi,${esgMetrics.totalEnergy},kWh\n`;
          csvContent += `Gas Metana Dikonversi,${esgMetrics.methaneConverted},m³\n`;
          csvContent += `CO2 Dihindari,${esgMetrics.co2Avoided},kg CO2e\n`;
          csvContent += `Sampah Diproses,${esgMetrics.wasteProcessed},kg\n`;
          csvContent += `Sampah Organik,${esgMetrics.organicWaste},kg\n`;
          csvContent += `Efisiensi Energi,${esgMetrics.energyEfficiency},%\n`;
          filename = 'biobox-esg-report.csv';
          break;
        
        case 'impact':
          csvContent = 'Kategori Dampak,Persentase\n';
          impactData.forEach(row => {
            csvContent += `${row.name},${row.value}%\n`;
          });
          filename = 'biobox-impact-report.csv';
          break;
      }

      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setLoading(false);
    }, 1000);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toLocaleString('id-ID')}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Laporan Energy & ESG</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Analisis dampak lingkungan dan keberlanjutan BioBox X
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="week">Minggu Ini</option>
            <option value="month">Bulan Ini</option>
            <option value="quarter">Kuartal Ini</option>
            <option value="year">Tahun Ini</option>
          </select>
        </div>
      </div>

      {/* Key ESG Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card text-center">
          <Zap className="w-8 h-8 text-orange-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {esgMetrics.totalEnergy.toLocaleString('id-ID')}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">kWh Total Energi</p>
          <div className="flex items-center justify-center mt-2 text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span className="text-sm">+12.5%</span>
          </div>
        </div>

        <div className="card text-center">
          <Globe className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {esgMetrics.methaneConverted.toLocaleString('id-ID')}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">m³ Metana Dikonversi</p>
          <div className="flex items-center justify-center mt-2 text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span className="text-sm">+8.3%</span>
          </div>
        </div>

        <div className="card text-center">
          <Leaf className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {esgMetrics.co2Avoided.toLocaleString('id-ID')}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">kg CO₂e Dihindari</p>
          <div className="flex items-center justify-center mt-2 text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span className="text-sm">+15.2%</span>
          </div>
        </div>

        <div className="card text-center">
          <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {esgMetrics.energyEfficiency}%
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Efisiensi Energi</p>
          <div className="flex items-center justify-center mt-2 text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span className="text-sm">+2.1%</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Performance */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Performa Bulanan</h3>
            <button
              onClick={() => downloadCSV('energy')}
              disabled={loading}
              className="btn-secondary flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download CSV</span>
            </button>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="energy" fill="#2E7D32" name="Energi (kWh)" />
                <Bar dataKey="waste" fill="#1976D2" name="Sampah (kg)" />
                <Bar dataKey="co2" fill="#F57C00" name="CO₂ Dihindari (kg)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Impact Distribution */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Distribusi Dampak</h3>
            <button
              onClick={() => downloadCSV('impact')}
              disabled={loading}
              className="btn-secondary flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download CSV</span>
            </button>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={impactData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {impactData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed ESG Metrics */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Metrik ESG Detail</h3>
          <button
            onClick={() => downloadCSV('esg')}
            disabled={loading}
            className="btn-primary flex items-center space-x-2"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>Download Laporan ESG</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-white">Environmental</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Sampah Diproses</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {esgMetrics.wasteProcessed.toLocaleString('id-ID')} kg
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Sampah Organik</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {esgMetrics.organicWaste.toLocaleString('id-ID')} kg
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Air Dihemat</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {esgMetrics.waterSaved.toLocaleString('id-ID')} L
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Kompos Dihasilkan</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {esgMetrics.soilImprovement.toLocaleString('id-ID')} kg
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-white">Social</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Komunitas Terlayani</span>
                <span className="font-medium text-gray-900 dark:text-white">5 Lokasi</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Unit Aktif</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {summaryMetrics.activeUnits} Unit
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Uptime Rata-rata</span>
                <span className="font-medium text-gray-900 dark:text-white">96.8%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Edukasi Lingkungan</span>
                <span className="font-medium text-gray-900 dark:text-white">12 Program</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-white">Governance</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Sertifikasi ISO</span>
                <span className="font-medium text-green-600">✓ Aktif</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Audit Lingkungan</span>
                <span className="font-medium text-green-600">✓ Lulus</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Transparansi Data</span>
                <span className="font-medium text-green-600">✓ Real-time</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Laporan Berkala</span>
                <span className="font-medium text-green-600">✓ Bulanan</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carbon Impact Summary */}
      <div className="card bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
        <div className="text-center">
          <Leaf className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Carbon Negative Impact
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            BioBox X telah menghindari <span className="font-bold text-green-600">
            {esgMetrics.co2Avoided.toLocaleString('id-ID')} kg CO₂e
            </span> emisi karbon
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Setara dengan menanam {Math.round(esgMetrics.co2Avoided / 22)} pohon atau 
            mengurangi {Math.round(esgMetrics.co2Avoided / 4.6)} liter bensin
          </p>
        </div>
      </div>
    </div>
  );
};

export default ESGReport;