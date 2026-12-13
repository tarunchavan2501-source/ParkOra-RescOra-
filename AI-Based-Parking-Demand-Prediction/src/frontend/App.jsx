import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AIDemandStudio from './pages/AIDemandStudio';
import Explorer from './pages/Explorer';
import Dashboard from './pages/Dashboard';
import ReserveModal from './components/ReserveModal';
import HostParkingModal from './components/HostParkingModal';
import { Building2 } from 'lucide-react';
import BookingPassesDrawer from './components/BookingPassesDrawer';
import Toast from './components/Toast';
import BottomNav from './components/BottomNav';
import AuthModal from './components/AuthModal';
import JudgeDemoTour from './components/JudgeDemoTour';
import { fetchParkingLots, fetchNearbyParking, DEFAULT_PARKING_LOTS } from './services/api';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';

function AppContent() {
  const { t } = useLanguage();
  const { requireAuth } = useAuth();

  // Soft off-white light mode by default
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('parkwise_theme');
    return saved ? saved === 'dark' : false;
  });

  // Default page is 'home' providing full overview of the platform
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'ai' | 'finder' | 'dashboard'
  const [parkingLots, setParkingLots] = useState(() => {
    try {
      if (typeof window !== 'undefined') {
        const custom = localStorage.getItem('parkora_custom_lots');
        if (custom) {
          const parsed = JSON.parse(custom);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return [...DEFAULT_PARKING_LOTS, ...parsed];
          }
        }
      }
    } catch (e) {}
    return DEFAULT_PARKING_LOTS;
  });
  const [hostModalOpen, setHostModalOpen] = useState(false);
  const [selectedLot, setSelectedLot] = useState(DEFAULT_PARKING_LOTS[0]);
  const [reserveModalOpen, setReserveModalOpen] = useState(false);
  const [lotToReserve, setLotToReserve] = useState(null);
  const [loading, setLoading] = useState(true);

  // Phase 5: Persisted Bookings State
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('parkwise_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [passesDrawerOpen, setPassesDrawerOpen] = useState(false);
  const [judgeTourOpen, setJudgeTourOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Search & Filter State for Parking Finder
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // all | available | ev | cheap
  const [searchRadius, setSearchRadius] = useState(5.0);
  const [searchCoords, setSearchCoords] = useState({ lat: 18.5285, lng: 73.8743 });
  const [mobileView, setMobileView] = useState('map'); // 'map' | 'list'
  const [userLocation, setUserLocation] = useState(null); // { lat, lng, accuracy }
  const [locatingUser, setLocatingUser] = useState(false);

  // Standalone Judge Page Redirect (Opens standalone page without App Navbar)
  useEffect(() => {
    try {
      const path = window.location.pathname;
      const params = new URLSearchParams(window.location.search);
      if (path === '/judge' || params.get('page') === 'judge' || params.get('view') === 'judge' || params.get('tab') === 'keynote') {
        window.location.href = `${import.meta.env.BASE_URL}judge.html`;
      }
    } catch {
      // Ignored
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('parkwise_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('parkwise_theme', 'light');
    }
  }, [darkMode]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  const loadLots = async () => {
    setLoading(true);
    const data = await fetchParkingLots();
    setParkingLots(data);
    if (data.length > 0 && !selectedLot) {
      setSelectedLot(data[0]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadLots();
  }, []);

  const handleSearchNearby = async (lat, lng, radius) => {
    setSearchCoords({ lat, lng });
    const res = await fetchNearbyParking(lat, lng, radius);
    if (res.parking_lots && res.parking_lots.length > 0) {
      setParkingLots(res.parking_lots);
      setSelectedLot(res.parking_lots[0]);
    }
  };

  // Live GPS Location Detection for Mobile & Web

  const handleAddNewLot = (newLot) => {
    setParkingLots((prev) => {
      const updated = [newLot, ...prev];
      try {
        const custom = localStorage.getItem('parkora_custom_lots');
        const list = custom ? JSON.parse(custom) : [];
        list.push(newLot);
        localStorage.setItem('parkora_custom_lots', JSON.stringify(list));
      } catch (e) {}
      return updated;
    });
    setToast({
      type: 'success',
      title: 'Parking Space Listed!',
      message: `${newLot.name} (${newLot.total_slots} bays) is now live on the Pune Smart City network!`
    });
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      showToast(t('toasts.geo_not_supported', 'Geolocation is not supported by your browser'), 'error');
      return;
    }
    setLocatingUser(true);
    showToast(t('toasts.detecting_gps', '📡 Detecting your live GPS location...'), 'info');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const coords = { lat: latitude, lng: longitude, accuracy };
        setUserLocation(coords);
        setSearchCoords({ lat: latitude, lng: longitude });
        setLocatingUser(false);
        showToast(t('toasts.gps_success', '📍 Live GPS location found!'), 'success');
        handleSearchNearby(latitude, longitude, searchRadius);
      },
      (error) => {
        setLocatingUser(false);
        console.warn('Geolocation error:', error);
        let msg = t('toasts.gps_error', 'Unable to get GPS location. Please allow location permissions.');
        showToast(msg, 'error');
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }
    );
  };

  const handleOpenReserve = (lot) => {
    requireAuth(() => {
      setLotToReserve(lot);
      setReserveModalOpen(true);
    }, 'reserve');
  };

  const handleBookingSuccess = (newBooking) => {
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    try {
      localStorage.setItem('parkwise_bookings', JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save booking to storage', e);
    }
    showToast(
      `${t('card.reserve', 'Slot')} ${newBooking.slotNumber || 'P-01'} ${t('toasts.slot_reserved', 'reserved!')}`,
      'success'
    );
  };

  const handleCancelBooking = (bookingId) => {
    const updated = bookings.filter((b) => (b.bookingId || b.id) !== bookingId);
    setBookings(updated);
    try {
      localStorage.setItem('parkwise_bookings', JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save booking to storage', e);
    }
    showToast(t('toasts.booking_cancelled', 'Booking pass cancelled'), 'info');
  };

  const handleExtendBooking = (bookingId, extraHours = 1) => {
    const updated = bookings.map((b) => {
      if ((b.bookingId || b.id) === bookingId) {
        return {
          ...b,
          durationHours: (b.durationHours || 2) + extraHours,
          totalAmount: (b.totalAmount || 40) + 20 * extraHours,
        };
      }
      return b;
    });
    setBookings(updated);
    try {
      localStorage.setItem('parkwise_bookings', JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save booking to storage', e);
    }
    showToast(t('toasts.booking_extended', 'Reservation extended by +1 hour!'), 'success');
  };

  const handleAddDemoPass = () => {
    const demoBooking = {
      bookingId: `BK-${Math.floor(100000 + Math.random() * 900000)}`,
      lotId: 'lot-002',
      lotName: 'FC Road Multilevel Parking',
      driverName: 'Aarav Sharma',
      phone: '9876543210',
      vehicleNumber: 'MH 12 AB 9988',
      slotNumber: 'B-04',
      durationHours: 2,
      totalAmount: 40,
      createdAt: Date.now() - (2 * 3600 - 8 * 60) * 1000, // exactly 8 mins remaining!
      status: 'CONFIRMED',
    };
    const updated = [demoBooking, ...bookings];
    setBookings(updated);
    try {
      localStorage.setItem('parkwise_bookings', JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save booking to storage', e);
    }
    showToast(t('toasts.demo_pass_created', 'Demo pass created (8 mins remaining)!'), 'info');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100 transition-colors duration-150 font-sans overflow-x-hidden">

      {/* Top Header with Home, AI Prediction, Parking Finder & City Insights */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        searchCoords={searchCoords}
        searchRadius={searchRadius}
        setSearchRadius={setSearchRadius}
        onSearchNearby={handleSearchNearby}
        onRefresh={loadLots}
        loading={loading}
        mobileView={mobileView}
        setMobileView={setMobileView}
        passesCount={bookings.length}
        onOpenPasses={() => setPassesDrawerOpen(true)}
        userLocation={userLocation}
        onLocateMe={handleLocateMe}
        locatingUser={locatingUser}
        onOpenJudgeTour={() => setJudgeTourOpen(true)}
        onOpenHostModal={() => setHostModalOpen(true)}
      />

      {/* Main Content Viewport — with pb-24 on mobile for BottomNav safe clearance */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 pb-24 sm:pb-6 min-w-0">
        {/* Page 0: Home — Comprehensive Information about Site & SIH Project */}
        {activeTab === 'home' && (
          <Home
            onNavigate={(tab) => setActiveTab(tab)}
            parkingLots={parkingLots}
            onOpenJudgeTour={() => setJudgeTourOpen(true)}
        onOpenHostModal={() => setHostModalOpen(true)}
          />
        )}

        {/* Page 1: SIH Core — AI-Based Parking Demand Prediction Studio */}
        {activeTab === 'ai' && (
          <AIDemandStudio
            parkingLots={parkingLots}
            onGoToFinder={() => setActiveTab('finder')}
            darkMode={darkMode}
          />
        )}

        {/* Page 2: Parking Finder (Map + Nearest Lots + Slot Reservation) */}
        {activeTab === 'finder' && (
          <Explorer
            parkingLots={parkingLots}
            onOpenHostModal={() => setHostModalOpen(true)}
            selectedLot={selectedLot}
            setSelectedLot={setSelectedLot}
            onOpenReserve={handleOpenReserve}
            searchCoords={searchCoords}
            searchRadius={searchRadius}
            setSearchRadius={setSearchRadius}
            darkMode={darkMode}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeFilter={activeFilter}
            mobileView={mobileView}
            onSearchNearby={handleSearchNearby}
            userLocation={userLocation}
            onLocateMe={handleLocateMe}
            locatingUser={locatingUser}
          />
        )}

        {/* Page 3: City Insights Dashboard */}
        {activeTab === 'dashboard' && (
          <Dashboard
            parkingLots={parkingLots}
            onOpenReserve={handleOpenReserve}
          />
        )}
      </main>

      {/* Reservation Modal */}
      <ReserveModal
        lot={lotToReserve}
        isOpen={reserveModalOpen}
        onClose={() => setReserveModalOpen(false)}
        onBookingSuccess={handleBookingSuccess}
        onOpenPasses={() => setPassesDrawerOpen(true)}
      />

      {/* Auth Modal (Login / Sign Up) */}
      <AuthModal />

      {/* Phase 5: My Parking Passes Slide-Over Drawer */}
      <BookingPassesDrawer
        isOpen={passesDrawerOpen}
        onClose={() => setPassesDrawerOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onExtendBooking={handleExtendBooking}
        onAddDemoPass={handleAddDemoPass}
        onGoToFinder={() => setActiveTab('finder')}
      />

      {/* SIH 2026 Interactive Judge Evaluation Tour */}
      <JudgeDemoTour
        isOpen={judgeTourOpen}
        onClose={() => setJudgeTourOpen(false)}
        onNavigateTab={(tab) => setActiveTab(tab)}
      />



      
      {/* Host Private Parking Modal */}
      <HostParkingModal
        isOpen={hostModalOpen}
        onClose={() => setHostModalOpen(false)}
        onAddLot={handleAddNewLot}
        onSelectLotAndNavigate={(lot) => {
          setSelectedLot(lot);
          setActiveTab('finder');
        }}
      />

      
      {/* Floating Quick Host Action Button (Always visible on all screens & tabs) */}
      <button
        type="button"
        onClick={() => setHostModalOpen(true)}
        className="fixed bottom-20 sm:bottom-6 right-3 sm:right-6 z-30 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-black shadow-xl shadow-emerald-700/40 ring-2 ring-white/90 dark:ring-slate-800/90 hover:scale-105 active:scale-95 transition-all cursor-pointer group animate-pulse-subtle"
        title="Monetize your private parking space or driveway on Parkora"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
        </span>
        <Building2 className="w-4 h-4 text-emerald-100 group-hover:rotate-6 transition-transform" />
        <span>List Parking</span>
        <span className="bg-white/20 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider hidden xs:inline-block">
          Host & Earn
        </span>
      </button>

      {/* Phase 5: Toast Notifications */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Phase 6: Mobile Bottom Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        passesCount={bookings.length}
        onOpenPasses={() => setPassesDrawerOpen(true)}
      />

      {/* Trustworthy Footer */}
      <footer className="border-t border-slate-200/80 dark:border-dark-border py-6 bg-white dark:bg-dark-card text-center text-xs text-slate-500 dark:text-slate-400 mb-14 sm:mb-0">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <img src={import.meta.env.BASE_URL + 'parkora-logo.png'} alt="Parkora Logo" className="w-6 h-6 rounded-full object-cover shadow-xs" />
            <span className="font-bold text-slate-800 dark:text-slate-200">PARKORA Pune</span>
            <span>—</span>
            <span>{t('app_footer.title', 'Smart India Hackathon (SIH) Smart Parking & AI Demand Prediction Platform')}</span>
          </div>
          <p className="text-[11px] text-slate-400">
            {t('app_footer.division', 'Pune Smart City Urban Mobility Division')}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}
