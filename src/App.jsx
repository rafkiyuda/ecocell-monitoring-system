import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import UnitDetail from './pages/UnitDetail';
import ESGReport from './pages/ESGReport';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import { bioboxUnits } from './data/mockData';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Handle theme toggle
  const toggleTheme = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Handle navigation
  const handleNavigation = (page, unitId = null) => {
    if (page === 'unit-detail' && unitId) {
      const unit = bioboxUnits.find(u => u.id === unitId);
      setSelectedUnit(unit);
    } else {
      setSelectedUnit(null);
    }
    setCurrentPage(page);
  };

  // Handle unit detail back navigation
  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
    setSelectedUnit(null);
  };

  // Render current page content
  const renderPageContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onUnitSelect={(unitId) => handleNavigation('unit-detail', unitId)} />;
      case 'unit-detail':
        return <UnitDetail unit={selectedUnit} onBack={handleBackToDashboard} />;
      case 'units':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Unit BioBox</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Kelola dan pantau semua unit BioBox
              </p>
            </div>
            <Dashboard onUnitSelect={(unitId) => handleNavigation('unit-detail', unitId)} showOnlyUnits={true} />
          </div>
        );
      case 'analytics':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analitik</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Analisis mendalam performa sistem
              </p>
            </div>
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Fitur Analitik Mendalam
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Halaman ini akan berisi analisis prediktif, machine learning insights, dan laporan performa detail.
              </p>
            </div>
          </div>
        );
      case 'esg-report':
        return <ESGReport />;
      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifikasi</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Kelola alert dan notifikasi sistem
              </p>
            </div>
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">🔔</div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Pusat Notifikasi
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Halaman ini akan berisi semua notifikasi, alert, dan pengaturan notifikasi.
              </p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Pengaturan</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Konfigurasi sistem dan preferensi
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* System Settings */}
              <div className="card">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Pengaturan Sistem
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Mode Gelap</span>
                    <button
                      onClick={toggleTheme}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        darkMode ? 'bg-primary-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          darkMode ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Notifikasi Push</span>
                    <span className="font-medium text-green-600">✓ Aktif</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Auto Refresh</span>
                    <span className="font-medium text-gray-900 dark:text-white">30 detik</span>
                  </div>
                </div>
              </div>

              {/* Data Settings */}
              <div className="card">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Pengaturan Data
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Interval Sync</span>
                    <span className="font-medium text-gray-900 dark:text-white">5 menit</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Backup Otomatis</span>
                    <span className="font-medium text-green-600">✓ Aktif</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Terakhir Backup</span>
                    <span className="font-medium text-gray-900 dark:text-white">2024-01-15</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Status API</span>
                    <span className="font-medium text-green-600">✓ Terhubung</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard onUnitSelect={(unitId) => handleNavigation('unit-detail', unitId)} />;
    }
  };

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigation}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        isMobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          darkMode={darkMode}
          onToggleTheme={toggleTheme}
          currentPage={currentPage}
          onToggleSidebarMobile={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 p-4 sm:p-6">
          {renderPageContent()}
        </main>
      </div>
    </div>
  );
}

export default App;