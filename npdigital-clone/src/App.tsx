import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Portfolio from './pages/Portfolio';
// Import other pages when they're created
// import Services from './pages/Services';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portfolio" element={<Portfolio />} />
          
          {/* Temporary placeholder routes - will be replaced with actual components */}
          <Route path="/services/*" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Services Page Coming Soon</h1></div></div>} />
          <Route path="/blog" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Blog Page Coming Soon</h1></div></div>} />
          
          {/* Service specific routes */}
          <Route path="/services/seo" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">SEO Services Coming Soon</h1></div></div>} />
          <Route path="/services/content-marketing" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Content Marketing Coming Soon</h1></div></div>} />
          <Route path="/services/paid-media" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Paid Media Coming Soon</h1></div></div>} />
          <Route path="/services/web-development" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Web Development Coming Soon</h1></div></div>} />
          <Route path="/services/digital-strategy" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Digital Strategy Coming Soon</h1></div></div>} />
          <Route path="/services/social-media" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Social Media Marketing Coming Soon</h1></div></div>} />
          
          {/* Additional routes */}
          <Route path="/careers" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Careers Coming Soon</h1></div></div>} />
          <Route path="/privacy" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Privacy Policy Coming Soon</h1></div></div>} />
          <Route path="/terms" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Terms of Service Coming Soon</h1></div></div>} />
          <Route path="/faq" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">FAQ Coming Soon</h1></div></div>} />
          <Route path="/support" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Support Coming Soon</h1></div></div>} />
          
          {/* 404 Route */}
          <Route path="*" element={<div className="section-padding"><div className="container"><h1 className="heading-lg">Page Not Found</h1><p className="text-xl text-gray-600 mt-4">The page you're looking for doesn't exist.</p></div></div>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
