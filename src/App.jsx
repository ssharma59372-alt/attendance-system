import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import QRScanner from './components/QRScanner';
import AttendanceForm from './components/AttendanceForm';
import AttendanceList from './components/AttendanceList';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('scan');

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50">
      <Toaster position="top-right" />
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'scan' && <QRScanner />}
        {activeTab === 'register' && <AttendanceForm />}
        {activeTab === 'records' && <AttendanceList />}
      </main>
    </div>
  );
}

export default App;