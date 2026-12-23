import { Route, Routes } from 'react-router-dom'
import AdminLayout from './components/layout/AdminLayout'
import MainLayout from './components/layout/MainLayout'
import RequireRole from './components/RequireRole'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminQuestionFormPage from './pages/admin/AdminQuestionFormPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'
import EditProfilePage from './pages/EditProfilePage'
import HomePage from './pages/HomePage'
import LeaderboardPage from './pages/LeaderboardPage'
import LoginPage from './pages/LoginPage'
import MarketPage from './pages/MarketPage'
import MarketsPage from './pages/MarketsPage'
import NotFoundPage from './pages/NotFoundPage'
import ProfilePage from './pages/ProfilePage'
import ProposePage from './pages/ProposePage'
import RegisterPage from './pages/RegisterPage'

export default function App() {
  return (
    <Routes>
      <Route path="/autentificare" element={<LoginPage />} />
      <Route path="/inregistrare" element={<RegisterPage />} />

      <Route element={<MainLayout />}>
        {/* Public (guests can read) */}
        <Route path="/" element={<HomePage />} />
        <Route path="/piete" element={<MarketsPage />} />
        <Route path="/piete/:id" element={<MarketPage />} />
        <Route path="/clasament" element={<LeaderboardPage />} />
        <Route path="/profil/:username" element={<ProfilePage />} />

        {/* Logged-in members */}
        <Route element={<RequireRole />}>
          <Route path="/propune" element={<ProposePage />} />
          <Route path="/profil/editare" element={<EditProfilePage />} />
        </Route>

        {/* Admins */}
        <Route element={<RequireRole role="admin" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="intrebari/noua" element={<AdminQuestionFormPage />} />
            <Route path="utilizatori" element={<AdminUsersPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
