import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './views/Home';
import About from './views/About';
import Login from './views/Login';
import Signup from './views/Signup';
import Privacy from './views/Privacy';
import Blog from './views/Blog';
import Cookies from './views/Cookies';
import Terms from './views/Terms';

import FAQs from './views/Faqs';


import Join from './views/Services/JoinChurches';
import Donate from './views/Services/Donate';
import Pledges from './views/Services/Pledges';
import ManageEvents from './views/Services/ManageEvents';
import Pricing from './views/Pricing';


import Jobs from './views/Jobs';
import TopJobs from './views/TopJobs.tsx';
import Internships from './views/Internships.tsx';
import LearnWeb3 from './views/LearnWeb3.tsx';
import Salaries from './views/Salaries.tsx';

import Dashboard from './admin/components/Dashboard';




function App() {
  return (
    <LanguageProvider>
      <NotificationProvider>
        <AuthProvider>
          <Router>
            <Routes>
              {/* Admin Route - Isolated from main layout */}
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              {/* Main Site Routes */}
              <Route
                path="*"
                element={
                  <div className="min-h-screen flex flex-col">
                    <Header />
                    <main className="flex-1">
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/home" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/blogs" element={<Blog />} />
                        <Route path="/jobs" element={<Jobs />} />
                        <Route path="/internships" element={<Internships />} />
                        <Route path="/top-jobs" element={<TopJobs />} />
                        <Route path="/learn" element={<LearnWeb3 />} />
                        <Route path="/salaries" element={<Salaries />} />
                        <Route path="/faqs" element={<FAQs />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/privacy" element={<Privacy />} />
                        <Route path="/terms" element={<Terms />} />
                        <Route path="/cookies" element={<Cookies />} />
                        <Route path="/pricing" element={<Pricing />} />

                        <Route path="/join-churches" element={<ProtectedRoute> <Join /> </ProtectedRoute>} />
                        <Route path="/donate" element={<ProtectedRoute> <Donate /> </ProtectedRoute>} />
                        <Route path="/pledges" element={<ProtectedRoute> <Pledges /> </ProtectedRoute>} />
                        <Route path="/manage-events" element={<ProtectedRoute> <ManageEvents /> </ProtectedRoute>} />
                      </Routes>
                    </main>
                    <Footer />
                  </div>
                }
              />
            </Routes>
          </Router>
        </AuthProvider>
      </NotificationProvider>
    </LanguageProvider>
  );
}

export default App;