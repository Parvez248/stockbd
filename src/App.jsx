import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Sidebar from './components/layout/Sidebar';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CompanyList from './pages/CompanyList';
import CompanyDetail from './pages/CompanyDetail';
import RiskDashboard from './pages/RiskDashboard';
import RumorChecker from './pages/RumorChecker';
import Education from './pages/Education';
import EducationArticle from './pages/EducationArticle';
import Watchlist from './pages/Watchlist';
import Profile from './pages/Profile';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCompanies from './pages/admin/ManageCompanies';
import UploadCSV from './pages/admin/UploadCSV';
import ManageAnnouncements from './pages/admin/ManageAnnouncements';
import ManageEducation from './pages/admin/ManageEducation';
import ViewAlerts from './pages/admin/ViewAlerts';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function AdminRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'ADMIN') return <Navigate to="/" replace />;
  return children;
}

function AdminLayout({ children }) {
  return (
    <div className="flex flex-1">
      <Sidebar />
      <main className="flex-1 bg-slate-50 overflow-auto">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/"                   element={<Home />} />
          <Route path="/login"              element={<Login />} />
          <Route path="/register"           element={<Register />} />
          <Route path="/companies"          element={<CompanyList />} />
          <Route path="/companies/:tradeCode" element={<CompanyDetail />} />
          <Route path="/dashboard"          element={<RiskDashboard />} />
          <Route path="/rumor-checker"      element={<RumorChecker />} />
          <Route path="/education"          element={<Education />} />
          <Route path="/education/:slug"    element={<EducationArticle />} />
          <Route path="/watchlist"          element={<ProtectedRoute><Watchlist /></ProtectedRoute>} />
          <Route path="/profile"            element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          <Route path="/admin"              element={<AdminRoute><AdminLayout><AdminDashboard /></AdminLayout></AdminRoute>} />
          <Route path="/admin/companies"    element={<AdminRoute><AdminLayout><ManageCompanies /></AdminLayout></AdminRoute>} />
          <Route path="/admin/upload-csv"   element={<AdminRoute><AdminLayout><UploadCSV /></AdminLayout></AdminRoute>} />
          <Route path="/admin/announcements"element={<AdminRoute><AdminLayout><ManageAnnouncements /></AdminLayout></AdminRoute>} />
          <Route path="/admin/education"    element={<AdminRoute><AdminLayout><ManageEducation /></AdminLayout></AdminRoute>} />
          <Route path="/admin/alerts"       element={<AdminRoute><AdminLayout><ViewAlerts /></AdminLayout></AdminRoute>} />

          <Route path="*"                   element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
