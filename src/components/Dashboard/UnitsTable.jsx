import React, { useState } from 'react';
import { 
  ChevronUp, 
  ChevronDown, 
  Search, 
  Filter,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

const UnitsTable = ({ units, onUnitClick }) => {
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'offline':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium border";
    switch (status) {
      case 'active':
        return `${baseClasses} status-active`;
      case 'warning':
        return `${baseClasses} status-warning`;
      case 'offline':
        return `${baseClasses} status-offline`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800 border-gray-200`;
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

  // Filter and sort units
  const filteredUnits = units
    .filter(unit => {
      const matchesSearch = unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           unit.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || unit.status === filterStatus;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      // Handle nested metrics
      if (sortField.includes('.')) {
        const [parent, child] = sortField.split('.');
        aValue = a[parent][child];
        bValue = b[parent][child];
      }

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ChevronUp className="w-4 h-4 text-gray-400" />;
    return sortDirection === 'asc' ? 
      <ChevronUp className="w-4 h-4 text-primary-600" /> : 
      <ChevronDown className="w-4 h-4 text-primary-600" />;
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Daftar Unit BioBox</h3>
        <div className="flex items-center space-x-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari unit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm appearance-none"
            >
              <option value="all">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="warning">Peringatan</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <span>Unit</span>
                  <SortIcon field="name" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('location')}
                  className="flex items-center space-x-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <span>Lokasi</span>
                  <SortIcon field="location" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('capacity')}
                  className="flex items-center space-x-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <span>Kapasitas</span>
                  <SortIcon field="capacity" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('metrics.energyGenerated')}
                  className="flex items-center space-x-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <span>Energi</span>
                  <SortIcon field="metrics.energyGenerated" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('metrics.contamination')}
                  className="flex items-center space-x-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <span>Kontaminasi</span>
                  <SortIcon field="metrics.contamination" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('metrics.uptime')}
                  className="flex items-center space-x-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <span>Uptime</span>
                  <SortIcon field="metrics.uptime" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <span>Status</span>
                  <SortIcon field="status" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Aksi</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredUnits.map((unit) => (
              <tr key={unit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(unit.status)}
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{unit.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{unit.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-gray-900 dark:text-white">{unit.location}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-gray-900 dark:text-white">{unit.capacity} kg/hari</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {unit.metrics.energyGenerated.toLocaleString('id-ID')} Wh
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`text-sm font-medium ${
                    unit.metrics.contamination > 12 ? 'text-red-600 dark:text-red-400' :
                    unit.metrics.contamination > 8 ? 'text-yellow-600 dark:text-yellow-400' :
                    'text-green-600 dark:text-green-400'
                  }`}>
                    {unit.metrics.contamination}%
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`text-sm font-medium ${
                    unit.metrics.uptime > 95 ? 'text-green-600 dark:text-green-400' :
                    unit.metrics.uptime > 85 ? 'text-yellow-600 dark:text-yellow-400' :
                    'text-red-600 dark:text-red-400'
                  }`}>
                    {unit.metrics.uptime}%
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={getStatusBadge(unit.status)}>
                    {getStatusText(unit.status)}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => onUnitClick?.(unit)}
                    className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    title="Lihat Detail"
                  >
                    <Eye className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUnits.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">Tidak ada unit yang ditemukan</p>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Menampilkan {filteredUnits.length} dari {units.length} unit</span>
          <div className="flex items-center space-x-4">
            <span>Aktif: {filteredUnits.filter(u => u.status === 'active').length}</span>
            <span>Peringatan: {filteredUnits.filter(u => u.status === 'warning').length}</span>
            <span>Offline: {filteredUnits.filter(u => u.status === 'offline').length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitsTable;