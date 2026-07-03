import { Routes, Route, Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import MentorDirectory from './pages/MentorDirectory'
import Training from './pages/Training'
import JobOpportunities from './pages/JobOpportunities'
import Community from './pages/Community'
import AdminDashboard from './pages/AdminDashboard'

const MainLayout = () => (
  <div className="app-container">
    <Navbar />
    <main className="main-content">
      <Outlet />
    </main>
  </div>
);

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/mentors" element={<MentorDirectory />} />
        <Route path="/training" element={<Training />} />
        <Route path="/jobs" element={<JobOpportunities />} />
        <Route path="/community" element={<Community />} />
      </Route>
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  )
}

export default App
