import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/header/Header';
import Sidebar from './components/sidebar/Sidebar';
import User from './components/User';
import Page from './components/page/Page';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <div>
      {/* Header and Sidebar */}
      <Header onMenuClick={toggleSidebar} />
      <Sidebar isOpen={sidebarOpen} onClose={toggleSidebar} />

      {/* ✅ Routes control which page is shown */}
      <Routes>
        <Route path="/" element={<Page />} />
        <Route path="/users" element={<User />} />
      </Routes>
    </div>
  );
}

export default App;