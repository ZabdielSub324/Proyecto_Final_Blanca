import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Contact from './components/Contact'; // pagina de contactoPage
import NosotrosPage from './pages/NosotrosPage'; // ¡Importa el nuevo componente Nosotros!
import './App.css';

function App() { 
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/nosotros" element={<NosotrosPage />} /> {/* ¡Aquí está la nueva ruta para Nosotros! */}
          <Route path="/contacto" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;