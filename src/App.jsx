import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages imports
import Homepage from './pages/Homepage';
import Men from './pages/Men';
import Women from './pages/Women';
import Exploring from './pages/Exploring';
import Selection from './pages/Selection';
import Cart from './pages/Cart';
import ViewOrder from './pages/ViewOrder';
import Login from './pages/Login';
import TroubleShooting from './pages/TroubleShooting';
import Blog from './pages/Blog';
import PolicyPage from './pages/PolicyPage';

// Scroll to top helper on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        
        {/* Main Content Area */}
        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/men" element={<Men />} />
            <Route path="/women" element={<Women />} />
            <Route path="/explore" element={<Exploring />} />
            <Route path="/product/:id" element={<Selection />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/view-order" element={<ViewOrder />} />
            <Route path="/login" element={<Login />} />
            <Route path="/troubleshooting" element={<TroubleShooting />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/policy/:type" element={<PolicyPage />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
