import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { GenericPage } from './pages/GenericPage';
import { Login } from './pages/Login';
import { AppProvider, useAppContext } from './contexts/LanguageContext';
import { AdminBar } from './components/AdminBar';

const AppContent: React.FC = () => {
  const { content } = useAppContext();
  
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-brand-base text-gray-100 font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route 
                path="/solucoes" 
                element={
                    <GenericPage 
                        title={content.routes.sol_t} 
                        subtitle={content.routes.sol_s}
                    />
                } 
            />
            
            <Route 
                path="/plataforma" 
                element={
                    <GenericPage 
                        title={content.routes.plat_t} 
                        subtitle={content.routes.plat_s}
                    />
                } 
            />
            
            <Route 
                path="/casos-de-uso" 
                element={
                    <GenericPage 
                        title={content.routes.use_t} 
                        subtitle={content.routes.use_s}
                    />
                } 
            />
            
            <Route 
                path="/contato" 
                element={
                    <GenericPage 
                        title={content.routes.cont_t} 
                        subtitle={content.routes.cont_s}
                    />
                } 
            />

            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer />
        <AdminBar />
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;