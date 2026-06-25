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
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <Header />
        <main className="content">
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
