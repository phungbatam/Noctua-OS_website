import { useState, useCallback } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './pages/Home';
import BootFlow from './pages/BootFlow';
import Subsystems from './pages/Subsystems';
import SyscallReference from './pages/SyscallReference';
import BuildGuide from './pages/BuildGuide';
import Drivers from './pages/Drivers';
import CommandReference from './pages/CommandReference';
import CommandDetail from './pages/CommandDetail';
import InstallationGuide from './pages/InstallationGuide';
import FilesystemLayout from './pages/FilesystemLayout';
import ConfigurationGuide from './pages/ConfigurationGuide';
import Credits from './pages/Credits';
import './App.css';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <div className="app-layout">
      <div className={`sidebar-backdrop${menuOpen ? ' visible' : ''}`} onClick={closeMenu} />
      <Sidebar menuOpen={menuOpen} />
      <div className="main-area">
        <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen(o => !o)} />
        <main className="content" onClick={closeMenu}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/boot-flow" element={<BootFlow />} />
            <Route path="/subsystems" element={<Subsystems />} />
            <Route path="/syscalls" element={<SyscallReference />} />
            <Route path="/build-guide" element={<BuildGuide />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/installation" element={<InstallationGuide />} />
            <Route path="/commands" element={<CommandReference />} />
            <Route path="/commands/:cmd" element={<CommandDetail />} />
            <Route path="/filesystem" element={<FilesystemLayout />} />
            <Route path="/config" element={<ConfigurationGuide />} />
            <Route path="/credits" element={<Credits />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
