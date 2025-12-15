import React, { useState } from 'react';
import './App.css';
import UserProfile from './components/UserProfile';
import ProductCard from './components/ProductCard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAvailableOnly, setShowAvailableOnly] = useState(false); // 🔹 filter
  const [message, setMessage] = useState(''); // 🔹 pesan setelah beli

  const userData = {
    name: "Romatua Situmorang",
    email: "romatua.4233250040@mhs.unimed.ac.id",
    avatar: "/vite.svg",
    joinDate: "2025-10-16"
  };

  // 🔹 Data produk
  const products = [
    { id: 1, name: "Laptop ASUS", price: 8500000, isAvailable: true },
    { id: 2, name: "Headset Razer", price: 1200000, isAvailable: false },
    { id: 3, name: "Mouse Logitech", price: 350000, isAvailable: true },
    { id: 4, name: "Keyboard Fantech", price: 250000, isAvailable: true },
    { id: 5, name: "Monitor Samsung", price: 1750000, isAvailable: false }
  ];

  // 🔹 Filter produk
  const filteredProducts = showAvailableOnly
    ? products.filter((p) => p.isAvailable)
    : products;

  // 🔹 Event ketika tombol beli diklik
  const handleBuy = (name) => {
    setMessage(`✅ Berhasil membeli ${name}`);
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <div className="App">
      <h1>Demo JSX dan Rendering</h1>

      {/* Toggle login state */}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>

      {/* Component dengan conditional rendering */}
      <UserProfile user={userData} isLoggedIn={isLoggedIn} />

      {/* Dynamic styling */}
      <div
        style={{
          padding: '20px',
          margin: '10px 0',
          backgroundColor: isLoggedIn ? '#d4edda' : '#f8d7da',
          border: `2px solid ${isLoggedIn ? '#c3e6cb' : '#f5c6cb'}`,
          borderRadius: '5px'
        }}
      >
        Status: {isLoggedIn ? '✅ Berhasil login' : '❌ Belum login'}
      </div>

      {/* ===== Latihan Mandiri (Versi Interaktif) ===== */}
      <h2>Daftar Produk</h2>

      {/* Tombol Filter */}
      <div style={{ marginBottom: '15px' }}>
        <button onClick={() => setShowAvailableOnly(false)}>Tampilkan Semua</button>
        <button onClick={() => setShowAvailableOnly(true)} style={{ marginLeft: '10px' }}>
          Hanya yang Tersedia
        </button>
      </div>

      {/* Pesan Notifikasi */}
      {message && (
        <div style={{
          backgroundColor: '#d1ecf1',
          color: '#0c5460',
          padding: '10px',
          borderRadius: '5px',
          marginBottom: '10px'
        }}>
          {message}
        </div>
      )}

      {/* Daftar Produk */}
      <div className="product-list">
        {filteredProducts.map((item) => (
          <ProductCard
            key={item.id}
            name={item.name}
            price={item.price}
            isAvailable={item.isAvailable}
            onBuy={() => handleBuy(item.name)} // 🔹 kirim fungsi beli
          />
        ))}
      </div>
    </div>
  );
}

export default App;
