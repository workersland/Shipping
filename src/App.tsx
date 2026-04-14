/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Track from './pages/Track';
import Quote from './pages/Quote';
import Admin from './pages/Admin';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Admin route without main layout */}
        <Route path="/admin" element={<Admin />} />
        
        {/* Public routes with main layout */}
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/track" element={<Track />} />
                <Route path="/quote" element={<Quote />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Privacy />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

