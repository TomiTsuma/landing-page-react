import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Features from './components/Features';
import Footer from './components/Footer';
import Tour from './components/Tour';
import './App.css';

function App() {
  const [runTour, setRunTour] = useState(false);

  const tourSteps = [
    {
      target: '#banner',
      content: 'This is the main banner of our application, where you can request a demo or take a tour.',
    },
    {
      target: '.card-span-img',
      content: 'These are the key features we offer, right out of the box.',
      placement: 'top',
    },
    {
      target: '.icon-group',
      content: 'You can find us on social media here.',
      placement: 'top',
    },
  ];

  const handleTourStart = () => {
    setRunTour(true);

  };

  const handleTourComplete = () => {
    setRunTour(false);
  };

  return (
    <Router>
      <Routes>

        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Banner onStartTour={handleTourStart} />
              <Features />
              <Footer />
              <Tour steps={tourSteps} run={runTour} onComplete={() => setRunTour(false)} />
            </>
          }
        />
        
      </Routes>
    </Router>
  );
}

export default App;
