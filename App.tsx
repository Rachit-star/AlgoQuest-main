
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Landing from './pages/Landing';
import WorldMap from './pages/WorldMap';
import Level from './pages/Level';
import Visualizer from './pages/Visualizer';
import Progress from './pages/Progress';
import StackLab from './pages/StackLab';
import BSTLevel from './pages/BSTLevel';
import GraphQuest from './pages/GraphQuest';
import PracticeMode from './components/PracticeMode'; // Added this import

// Helper component to handle conditional Navbar rendering
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const showNav = location.pathname !== '/';

  return (
    <div className="min-h-screen bg-transparent text-slate-200 flex flex-col">
      {showNav && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/map" element={<WorldMap />} />
          <Route path="/level" element={<Level />} />
          <Route path="/stack-lab" element={<StackLab />} />
          <Route path="/bst-level" element={<BSTLevel />} />
          <Route path="/graph-quest" element={<GraphQuest />} />
          <Route path="/visualizer" element={<Visualizer />} />
          <Route path="/progress" element={<Progress />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
