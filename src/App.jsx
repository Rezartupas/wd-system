import { Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProtectedRoute from './router/ProtectedRoute.jsx'

// Partner Dashboard Layout & Pages
import DashboardLayout from './layouts/DashboardLayout.jsx'
import DashboardPage from './pages/dashboard/DashboardPage.jsx'
import PencairanPage from './pages/dashboard/PencairanPage.jsx'
import RiwayatPage from './pages/dashboard/RiwayatPage.jsx'
import PanduanPage from './pages/dashboard/PanduanPage.jsx'
import ProfilPage from './pages/dashboard/ProfilPage.jsx'

// Admin Dashboard Layout & Pages
import AdminDashboardLayout from './layouts/AdminDashboardLayout.jsx'
import AdminOverviewPage from './pages/admin/AdminOverviewPage.jsx'
import AdminTransaksiPage from './pages/admin/AdminTransaksiPage.jsx'
import AdminLaporanPage from './pages/admin/AdminLaporanPage.jsx'
import AdminMitraPage from './pages/admin/AdminMitraPage.jsx'
import AdminPengaturanPage from './pages/admin/AdminPengaturanPage.jsx'

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LoginPage />} />

      {/* ── Partner Dashboard Routes (role: partner) ── */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute role="partner">
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="pencairan" element={<PencairanPage />} />
        <Route path="riwayat"   element={<RiwayatPage />} />
        <Route path="panduan"   element={<PanduanPage />} />
        <Route path="profil"    element={<ProfilPage />} />
      </Route>

      {/* ── Admin Dashboard Routes (role: admin) ── */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index         element={<AdminOverviewPage />} />
        <Route path="transaksi"  element={<AdminTransaksiPage />} />
        <Route path="laporan"    element={<AdminLaporanPage />} />
        <Route path="mitra"      element={<AdminMitraPage />} />
        <Route path="pengaturan" element={<AdminPengaturanPage />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
