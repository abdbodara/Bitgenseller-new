import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Items from './Items';
import ItemDetail from './ItemDetail';
import { DataProvider } from '../state/DataContext';

function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <DataProvider>
      {!isHome && (
        <nav className="main-nav">
          <Link to="/" className="nav-link">
            ⬅ Back to Items
          </Link>
        </nav>
      )}
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Items />} />
          <Route path="/items/:id" element={<ItemDetail />} />
        </Routes>
      </main>
    </DataProvider>
  );
}

export default App;
