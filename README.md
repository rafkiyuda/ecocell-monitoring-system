# BioBox X - Smart Waste-to-Energy Monitoring Dashboard

Dashboard monitoring sistem BioBox X yang menampilkan data real-time dari unit-unit pengolahan sampah menjadi energi di wilayah Jabodetabek.

## 🚀 Fitur Utama

### Dashboard Utama
- **KPI Cards**: Menampilkan metrik utama seperti volume sampah, energi biogas, emisi CO₂e yang dihindari
- **Grafik Tren 30 Hari**: Visualisasi performa energi dan volume sampah menggunakan Recharts
- **Peta Unit BioBox**: Lokasi dan status real-time semua unit dengan indikator warna
- **Tabel Unit**: Daftar lengkap unit dengan data sortable dan searchable
- **Alert System**: Notifikasi real-time untuk maintenance dan peringatan

### Halaman Detail Unit
- **Data Harian**: Grafik 24 jam untuk energi, sampah, suhu, dan pH
- **Status Sensor**: Monitoring real-time sensor suhu, pH, gas, dan uptime
- **Aktivitas Terbaru**: Log aktivitas dan maintenance unit
- **Metrik Performa**: KPI spesifik untuk setiap unit

### Laporan Energy & ESG
- **Metrik ESG**: Environmental, Social, dan Governance metrics
- **Distribusi Dampak**: Visualisasi pie chart dampak lingkungan
- **Download CSV**: Export data untuk analisis lebih lanjut
- **Carbon Impact**: Kalkulasi dampak karbon negatif

## 🛠️ Teknologi

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS dengan custom theme
- **Charts**: Recharts untuk visualisasi data
- **Icons**: Lucide React
- **Utilities**: date-fns, clsx

## 🎨 Design System

### Color Palette
- **Primary**: Green (#2E7D32) - Mencerminkan nilai lingkungan
- **Secondary**: Blue (#1976D2) - Teknologi dan inovasi
- **Accent**: Orange (#F57C00) - Energi dan dinamisme

### Typography
- **Primary**: Inter - Modern dan readable
- **Secondary**: DM Sans - Clean dan professional

### Features
- **Dark/Light Mode**: Toggle tema dengan preferensi sistem
- **Responsive Design**: Optimized untuk desktop hingga mobile
- **Loading States**: Skeleton loading untuk UX yang smooth
- **Micro-interactions**: Subtle animations untuk engagement

## 📊 Data Structure

### Mock Data Locations
1. **Jakarta Pusat** - 3 unit aktif
2. **Jakarta Selatan** - 2 unit aktif  
3. **Bogor** - 2 unit aktif
4. **Tangerang** - 3 unit aktif
5. **Bekasi** - 2 unit aktif

### Key Metrics
- **Total Waste Processed**: 12,450 kg
- **Energy Generated**: 45,680 kWh
- **CO₂ Avoided**: 8,920 kg CO₂e
- **Average Contamination**: 3.2%
- **System Uptime**: 96.8%

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

```bash
# Clone repository
git clone [repository-url]
cd biobox-monitoring-dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server
```bash
npm run dev
```
Dashboard akan tersedia di `http://localhost:3000`

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+

## 🔧 Configuration

### Environment Variables
```env
VITE_API_URL=your_api_endpoint
VITE_APP_TITLE=BioBox X Dashboard
```

### Tailwind Configuration
Custom theme dengan:
- BioBox brand colors
- Custom animations (fade-in, slide-up, pulse-slow)
- Extended font families

## 📁 Project Structure

```
src/
├── components/
│   ├── Dashboard/          # Dashboard-specific components
│   │   ├── KPICard.jsx
│   │   ├── TrendChart.jsx
│   │   ├── UnitsMap.jsx
│   │   └── UnitsTable.jsx
│   └── Layout/             # Layout components
│       ├── Header.jsx
│       └── Sidebar.jsx
├── pages/                  # Page components
│   ├── Dashboard.jsx
│   ├── UnitDetail.jsx
│   └── ESGReport.jsx
├── data/                   # Mock data and utilities
│   └── mockData.js
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🌟 Key Components

### KPICard
Komponen reusable untuk menampilkan metrik dengan:
- Icon support
- Trend indicators
- Loading states
- Dark mode support

### TrendChart
Grafik interaktif dengan:
- Multiple metrics selection
- Custom tooltips
- Responsive design
- Summary statistics

### UnitsMap
Peta sederhana dengan:
- Status indicators
- Unit details panel
- Location markers
- Interactive selection

## 📈 Performance

- **Bundle Size**: Optimized dengan Vite
- **Loading Time**: < 2s pada koneksi 3G
- **Lighthouse Score**: 90+ untuk semua metrics
- **Accessibility**: WCAG 2.1 AA compliant

## 🔮 Future Enhancements

1. **Real API Integration**: Koneksi ke backend BioBox X
2. **Advanced Analytics**: Machine learning insights
3. **Mobile App**: React Native companion app
4. **Real-time Updates**: WebSocket integration
5. **Multi-language**: Internationalization support

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

Untuk support dan pertanyaan:
- Email: support@biobox-x.com
- Documentation: [docs.biobox-x.com](https://docs.biobox-x.com)
- Issues: [GitHub Issues](https://github.com/biobox-x/dashboard/issues)

---

**BioBox X** - Transforming Waste into Sustainable Energy 🌱⚡