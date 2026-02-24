import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Globe, LogOut, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

// Import language files for header (Web3 style)
import enHeader from './en/header.json';
import zhHeader from './zh/header.json';
import jaHeader from './ja/header.json';
import esHeader from './es/header.json';

const languageMap = {
  en: enHeader,
  zh: zhHeader,
  ja: jaHeader,
  es: esHeader,
};

interface HeaderContent {
  slogan: string;
  nav: {
    web3Jobs: string;
    salaries: string;
    internships: string;
    learnWeb3: string;
    topWeb3Jobs: string;
    login: string;
    postJob: string;
    myAccount: string;
    logout: string;
  };
  languageSelector: {
    heading: string;
    changeLanguageLabel: string;
  };
}

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [pageContent, setPageContent] = useState<HeaderContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { user, logout } = useAuth();
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const navigate = useNavigate();

  // Load language content
  useEffect(() => {
    const loadContent = () => {
      setIsLoading(true);
      try {
        const content = languageMap[currentLanguage?.code as keyof typeof languageMap] ?? languageMap.en;
        setPageContent(content);
      } catch (err) {
        console.error(`Failed to load ${currentLanguage?.code} content:`, err);
        setPageContent(languageMap.en);
      } finally {
        setIsLoading(false);
      }
    };

    loadContent();
  }, [currentLanguage]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleLanguageChange = (languageCode: string) => {
    changeLanguage(languageCode);
    setIsLanguageOpen(false);
    setIsMenuOpen(false);
  };

  if (isLoading || !pageContent) {
    return (
      <div className="h-20 flex items-center justify-center bg-gradient-to-r from-[#5D1134] to-[#17030E]">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-white"></div>
      </div>
    );
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="sticky top-0 z-50"
    >
      {/* Top Slogan Bar */}
      <div className="bg-gradient-to-r from-purple-950 via-[#4B0929] to-pink-900 text-white py-3 text-center font-bold text-lg md:text-xl tracking-wide shadow-lg">
        {pageContent.slogan}
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-gradient-to-r from-purple-900 via-[#4B0929] to-pink-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo / Brand */}
            <Link to="/" className="flex items-center space-x-3">
              <span className="text-2xl font-bold text-white tracking-tight">
                Web3 Career
              </span>
            </Link>

            {/* Desktop Nav - Direct Links */}
            <nav className="hidden md:flex items-center space-x-8 text-white text-sm font-medium">
              <Link to="/jobs" className="hover:text-pink-300 transition-colors">
                {pageContent.nav.web3Jobs}
              </Link>
              <Link to="/salaries" className="hover:text-pink-300 transition-colors">
                {pageContent.nav.salaries}
              </Link>
              <Link to="/internships" className="hover:text-pink-300 transition-colors">
                {pageContent.nav.internships}
              </Link>
              <Link to="/learn" className="hover:text-pink-300 transition-colors">
                {pageContent.nav.learnWeb3}
              </Link>
              <Link to="/top-jobs" className="hover:text-pink-300 transition-colors">
                {pageContent.nav.topWeb3Jobs}
              </Link>
            </nav>

            {/* Right Side - Language + Auth + Post Job */}
            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                  className="flex items-center space-x-2 p-2 text-white hover:text-pink-300 transition-colors"
                  aria-label={pageContent.languageSelector.changeLanguageLabel}
                >
                  <Globe size={20} />
                  <span className="hidden sm:inline">{currentLanguage?.name}</span>
                </button>

                {isLanguageOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 mt-2 bg-purple-950 rounded-lg shadow-xl border border-pink-600 py-2 w-48 z-50 text-white"
                  >
                    <div className="px-4 py-2 text-sm font-semibold border-b border-pink-700">
                      {pageContent.languageSelector.heading}
                    </div>
                    {availableLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full px-4 py-2 text-left hover:bg-pink-900 flex items-center space-x-3 transition-colors ${
                          currentLanguage?.code === lang.code ? 'bg-pink-950' : ''
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Login / User */}
              {user?.isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <Link
                    to="/account"
                    className="text-white hover:text-pink-300 flex items-center space-x-2"
                  >
                    <User size={20} />
                    <span className="hidden sm:inline">{user.name}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-white hover:text-pink-300"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg bg-white text-purple-900 font-medium hover:bg-pink-100 transition-colors"
                >
                  {pageContent.nav.login}
                </Link>
              )}

              {/* Post a Job Button */}
              <Link
                to="/post-job"
                className="px-5 py-2.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-md"
              >
                {pageContent.nav.postJob}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-white p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-purple-950 border-t border-pink-800 text-white"
        >
          <div className="px-4 py-4 space-y-4">
            <Link
              to="/jobs"
              className="block hover:text-pink-300 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.web3Jobs}
            </Link>
            <Link
              to="/salaries"
              className="block hover:text-pink-300 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.salaries}
            </Link>
            <Link
              to="/internships"
              className="block hover:text-pink-300 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.internships}
            </Link>
            <Link
              to="/learn"
              className="block hover:text-pink-300 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.learnWeb3}
            </Link>
            <Link
              to="/top-jobs"
              className="block hover:text-pink-300 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.topWeb3Jobs}
            </Link>

            {/* Mobile Auth + Post Job */}
            <div className="pt-4 border-t border-pink-800 space-y-4">
              {user?.isAuthenticated ? (
                <>
                  <Link
                    to="/account"
                    className="block hover:text-pink-300 py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    My Account
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block hover:text-pink-300 py-2 w-full text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="block hover:text-pink-300 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {pageContent.nav.login}
                </Link>
              )}

              <Link
                to="/post-job"
                className="block mt-2 px-5 py-3 bg-green-600 text-white font-semibold rounded-lg text-center hover:bg-green-700"
                onClick={() => setIsMenuOpen(false)}
              >
                {pageContent.nav.postJob}
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;