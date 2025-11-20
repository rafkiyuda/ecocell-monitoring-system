import React from 'react';
import { 
  Home, 
  BarChart3, 
  MapPin, 
  FileText, 
  Settings, 
  Bell,
  Leaf,
  Zap
} from 'lucide-react';
import bioboxLogo from '../../assets/biobox-logo.png';

const Sidebar = ({ currentPage, onNavigate, collapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'units', label: 'Unit BioBox', icon: MapPin },
    { id: 'analytics', label: 'Analitik', icon: BarChart3 },
    { id: 'esg-report', label: 'Laporan ESG', icon: FileText },
    { id: 'notifications', label: 'Notifikasi', icon: Bell },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={onCloseMobile}
        />
      )}

      <div
        className={`bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-transform duration-300 
        fixed inset-y-0 left-0 z-40 transform md:relative md:translate-x-0 
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} 
        flex flex-col h-screen md:h-full w-64 ${collapsed ? 'md:w-16' : 'md:w-64'}`}
      >
      {/* Logo */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 flex items-center justify-center">
            <img 
              src={bioboxLogo} 
              alt="BioBox Logo" 
              className="w-8 h-8 object-contain"
            />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">BioBox</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Monitoring Dashboard</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                  : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
              title={collapsed ? item.label : ''}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && (
                <span className="font-medium">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Status Summary */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Status Sistem</span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Unit Aktif</span>
                <span className="text-green-600 dark:text-green-400 font-medium">9/12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Energi Hari Ini</span>
                <span className="text-primary-600 dark:text-primary-400 font-medium">15.2 kWh</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Collapse Toggle */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
        >
          <div className={`w-4 h-4 border-2 border-gray-400 rounded transition-transform duration-200 ${
            collapsed ? 'rotate-180' : ''
          }`}>
            <div className="w-0 h-0 border-l-2 border-r-2 border-t-2 border-transparent border-t-gray-400 ml-0.5 mt-1"></div>
          </div>
        </button>
      </div>
      </div>
    </>
  );
};

export default Sidebar;