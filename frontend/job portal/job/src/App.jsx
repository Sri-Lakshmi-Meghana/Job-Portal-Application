import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Jobs from './pages/Jobs.jsx';
import Apply from './pages/Apply.jsx';
import JobDetails from './pages/JobDetails.jsx';
import ProtectedRoute from './components/ProtectedRoute';
import MyApplications from './pages/MyApplications.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminProtectedRoute from './components/AdminProtectedRoute.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/apply" element={<ProtectedRoute><Apply /></ProtectedRoute>}/>
        <Route path="/job-details" element={<JobDetails />} />
        <Route path="/my-applications" element={<ProtectedRoute><MyApplications /></ProtectedRoute>}/>
        <Route path="/admin" element={<AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>}/>
        <Route path="/admin-login" element={<AdminLogin />} />

        </Routes>
    </BrowserRouter>
  );
}


export default App;
