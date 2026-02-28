import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/ui/WhatsAppButton';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Webinars from './pages/Webinars';
import OpenResources from './pages/OpenResources';
import Booklist from './pages/Booklist';
import ResourcesHub from './pages/ResourcesHub';
import Contact from './pages/Contact';
import CourseDetail from './pages/CourseDetail';

function App() {
  return (
    <Router>
      <Navbar />
      <WhatsAppButton />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/resources" element={<ResourcesHub />} />
          <Route path="/webinars" element={<Webinars />} />
          <Route path="/open-resources" element={<OpenResources />} />
          <Route path="/booklist" element={<Booklist />} />
          <Route path="/gallery" element={<div className="section container text-center"><h2>Gallery (Coming Soon)</h2></div>} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
