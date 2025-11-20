// Mock data untuk BioBox X Dashboard
// Data menggunakan timezone Asia/Jakarta

export const locations = [
  { id: 'jakarta', name: 'Jakarta', coordinates: [-6.2088, 106.8456] },
  { id: 'bogor', name: 'Bogor', coordinates: [-6.5971, 106.8060] },
  { id: 'depok', name: 'Depok', coordinates: [-6.4025, 106.7942] },
  { id: 'tangerang', name: 'Tangerang', coordinates: [-6.1783, 106.6319] },
  { id: 'bekasi', name: 'Bekasi', coordinates: [-6.2383, 106.9756] }
];

export const bioboxUnits = [
  {
    id: 'BB001',
    name: 'BioBox Jakarta Pusat',
    location: 'Jakarta',
    coordinates: [-6.1751, 106.8650],
    capacity: 500, // kg per hari
    status: 'active',
    lastUpdate: '2024-01-15T14:30:00+07:00',
    metrics: {
      wasteProcessed: 425,
      organicProcessed: 380,
      energyGenerated: 1250, // Wh
      co2Avoided: 85,
      contamination: 8.5,
      uptime: 98.2,
      gasLevel: 'safe'
    }
  },
  {
    id: 'BB002',
    name: 'BioBox Jakarta Selatan',
    location: 'Jakarta',
    coordinates: [-6.2615, 106.8106],
    capacity: 750,
    status: 'active',
    lastUpdate: '2024-01-15T14:28:00+07:00',
    metrics: {
      wasteProcessed: 680,
      organicProcessed: 615,
      energyGenerated: 1890,
      co2Avoided: 125,
      contamination: 9.2,
      uptime: 96.8,
      gasLevel: 'safe'
    }
  },
  {
    id: 'BB003',
    name: 'BioBox Bogor Kota',
    location: 'Bogor',
    coordinates: [-6.5971, 106.8060],
    capacity: 400,
    status: 'warning',
    lastUpdate: '2024-01-15T14:25:00+07:00',
    metrics: {
      wasteProcessed: 320,
      organicProcessed: 285,
      energyGenerated: 920,
      co2Avoided: 62,
      contamination: 15.8,
      uptime: 89.5,
      gasLevel: 'warning'
    }
  },
  {
    id: 'BB004',
    name: 'BioBox Depok Margonda',
    location: 'Depok',
    coordinates: [-6.3728, 106.8324],
    capacity: 600,
    status: 'active',
    lastUpdate: '2024-01-15T14:32:00+07:00',
    metrics: {
      wasteProcessed: 540,
      organicProcessed: 485,
      energyGenerated: 1580,
      co2Avoided: 105,
      contamination: 10.2,
      uptime: 94.7,
      gasLevel: 'safe'
    }
  },
  {
    id: 'BB005',
    name: 'BioBox Tangerang BSD',
    location: 'Tangerang',
    coordinates: [-6.3019, 106.6519],
    capacity: 800,
    status: 'active',
    lastUpdate: '2024-01-15T14:29:00+07:00',
    metrics: {
      wasteProcessed: 720,
      organicProcessed: 650,
      energyGenerated: 2100,
      co2Avoided: 140,
      contamination: 9.8,
      uptime: 97.3,
      gasLevel: 'safe'
    }
  },
  {
    id: 'BB006',
    name: 'BioBox Bekasi Timur',
    location: 'Bekasi',
    coordinates: [-6.2751, 106.9920],
    capacity: 450,
    status: 'offline',
    lastUpdate: '2024-01-15T12:15:00+07:00',
    metrics: {
      wasteProcessed: 0,
      organicProcessed: 0,
      energyGenerated: 0,
      co2Avoided: 0,
      contamination: 0,
      uptime: 0,
      gasLevel: 'offline'
    }
  },
  {
    id: 'BB007',
    name: 'BioBox Jakarta Barat',
    location: 'Jakarta',
    coordinates: [-6.1352, 106.7606],
    capacity: 550,
    status: 'active',
    lastUpdate: '2024-01-15T14:31:00+07:00',
    metrics: {
      wasteProcessed: 485,
      organicProcessed: 435,
      energyGenerated: 1420,
      co2Avoided: 95,
      contamination: 10.5,
      uptime: 95.8,
      gasLevel: 'safe'
    }
  },
  {
    id: 'BB008',
    name: 'BioBox Bogor Sentul',
    location: 'Bogor',
    coordinates: [-6.5589, 106.8361],
    capacity: 350,
    status: 'active',
    lastUpdate: '2024-01-15T14:27:00+07:00',
    metrics: {
      wasteProcessed: 295,
      organicProcessed: 265,
      energyGenerated: 850,
      co2Avoided: 58,
      contamination: 11.2,
      uptime: 92.4,
      gasLevel: 'safe'
    }
  },
  {
    id: 'BB009',
    name: 'BioBox Depok UI',
    location: 'Depok',
    coordinates: [-6.3613, 106.8244],
    capacity: 700,
    status: 'active',
    lastUpdate: '2024-01-15T14:33:00+07:00',
    metrics: {
      wasteProcessed: 625,
      organicProcessed: 560,
      energyGenerated: 1820,
      co2Avoided: 122,
      contamination: 10.4,
      uptime: 96.2,
      gasLevel: 'safe'
    }
  },
  {
    id: 'BB010',
    name: 'BioBox Tangerang Alam Sutera',
    location: 'Tangerang',
    coordinates: [-6.2275, 106.6630],
    capacity: 650,
    status: 'warning',
    lastUpdate: '2024-01-15T14:26:00+07:00',
    metrics: {
      wasteProcessed: 520,
      organicProcessed: 450,
      energyGenerated: 1380,
      co2Avoided: 92,
      contamination: 13.5,
      uptime: 88.7,
      gasLevel: 'warning'
    }
  },
  {
    id: 'BB011',
    name: 'BioBox Bekasi Harapan Indah',
    location: 'Bekasi',
    coordinates: [-6.1889, 107.0014],
    capacity: 500,
    status: 'active',
    lastUpdate: '2024-01-15T14:30:00+07:00',
    metrics: {
      wasteProcessed: 445,
      organicProcessed: 400,
      energyGenerated: 1300,
      co2Avoided: 87,
      contamination: 10.1,
      uptime: 94.5,
      gasLevel: 'safe'
    }
  },
  {
    id: 'BB012',
    name: 'BioBox Jakarta Utara',
    location: 'Jakarta',
    coordinates: [-6.1384, 106.8759],
    capacity: 600,
    status: 'active',
    lastUpdate: '2024-01-15T14:29:00+07:00',
    metrics: {
      wasteProcessed: 535,
      organicProcessed: 480,
      energyGenerated: 1560,
      co2Avoided: 104,
      contamination: 10.3,
      uptime: 95.1,
      gasLevel: 'safe'
    }
  }
];

// Data tren 30 hari terakhir
export const trendData = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  
  const baseEnergy = 12000 + Math.random() * 4000;
  const baseWaste = 4500 + Math.random() * 1500;
  
  return {
    date: date.toISOString().split('T')[0],
    energy: Math.round(baseEnergy),
    waste: Math.round(baseWaste),
    co2Avoided: Math.round(baseWaste * 0.021), // 21g CO2 per kg waste
    efficiency: Math.round(85 + Math.random() * 10)
  };
});

// Data harian untuk detail unit (24 jam)
export const generateHourlyData = (unitId) => {
  return Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0');
    const baseValue = 50 + Math.random() * 30;
    
    return {
      time: `${hour}:00`,
      energy: Math.round(baseValue + Math.sin(i * 0.5) * 20),
      waste: Math.round((baseValue + Math.sin(i * 0.3) * 15) * 0.8),
      temperature: Math.round(35 + Math.random() * 10),
      ph: (6.5 + Math.random() * 1.5).toFixed(1),
      gasLevel: Math.random() > 0.9 ? 'warning' : 'safe'
    };
  });
};

// Alerts/Notifikasi
export const alerts = [
  {
    id: 'alert001',
    unitId: 'BB003',
    type: 'warning',
    message: 'Tingkat kontaminasi tinggi terdeteksi',
    timestamp: '2024-01-15T14:25:00+07:00',
    severity: 'medium'
  },
  {
    id: 'alert002',
    unitId: 'BB006',
    type: 'error',
    message: 'Unit offline - koneksi terputus',
    timestamp: '2024-01-15T12:15:00+07:00',
    severity: 'high'
  },
  {
    id: 'alert003',
    unitId: 'BB010',
    type: 'warning',
    message: 'Gas level mencapai batas peringatan',
    timestamp: '2024-01-15T14:26:00+07:00',
    severity: 'medium'
  },
  {
    id: 'alert004',
    unitId: 'BB001',
    type: 'info',
    message: 'Maintenance terjadwal dalam 2 hari',
    timestamp: '2024-01-15T09:00:00+07:00',
    severity: 'low'
  }
];

// Summary metrics untuk dashboard utama
export const summaryMetrics = {
  totalWasteProcessed: bioboxUnits.reduce((sum, unit) => sum + unit.metrics.wasteProcessed, 0),
  totalOrganicProcessed: bioboxUnits.reduce((sum, unit) => sum + unit.metrics.organicProcessed, 0),
  totalEnergyGenerated: bioboxUnits.reduce((sum, unit) => sum + unit.metrics.energyGenerated, 0),
  totalCO2Avoided: bioboxUnits.reduce((sum, unit) => sum + unit.metrics.co2Avoided, 0),
  averageContamination: (bioboxUnits.reduce((sum, unit) => sum + unit.metrics.contamination, 0) / bioboxUnits.length).toFixed(1),
  averageUptime: (bioboxUnits.reduce((sum, unit) => sum + unit.metrics.uptime, 0) / bioboxUnits.length).toFixed(1),
  activeUnits: bioboxUnits.filter(unit => unit.status === 'active').length,
  warningUnits: bioboxUnits.filter(unit => unit.status === 'warning').length,
  offlineUnits: bioboxUnits.filter(unit => unit.status === 'offline').length,
  totalUnits: bioboxUnits.length
};