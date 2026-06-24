import React, { useEffect, useState, useCallback } from 'react';
import DishCard from './DishCard';
import { fetchDishes, toggleDish, subscribeToDishUpdates } from './api';
import './App.css';

function App() {
  const [dishes, setDishes] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => {
    fetchDishes()
      .then(res => setDishes(res.data.data))
      .catch(() => setError('Failed to load dishes. Make sure the backend is running.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToDishUpdates((updatedDish) => {
      setDishes(prev =>
        prev.map(d => d.dishId === updatedDish.dishId ? updatedDish : d)
      );
      showNotification(
        `"${updatedDish.dishName}" was ${updatedDish.isPublished ? 'published' : 'unpublished'} remotely!`,
        'info'
      );
    });
    return unsubscribe;
  }, []);

  const handleToggle = useCallback(async (dishId) => {
    try {
      const res = await toggleDish(dishId);
      const updated = res.data.data;
      setDishes(prev => prev.map(d => d.dishId === updated.dishId ? updated : d));
      showNotification(`"${updated.dishName}" is now ${updated.isPublished ? 'Published ✓' : 'Unpublished'}`);
    } catch {
      showNotification('Failed to update dish status.', 'error');
    }
  }, []);

  const filtered = dishes.filter(d => {
    if (filter === 'published') return d.isPublished;
    if (filter === 'unpublished') return !d.isPublished;
    return true;
  });

  const publishedCount = dishes.filter(d => d.isPublished).length;
  const unpublishedCount = dishes.length - publishedCount;

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-title">
            <span className="header-icon">🍽️</span>
            <div>
              <h1>Dish Dashboard</h1>
              <p>Manage your menu visibility</p>
            </div>
          </div>
          <div className="live-badge">
            <span className="live-dot"></span> Live
          </div>
        </div>
      </header>

      <main className="main">
        <div className="stats-bar">
          <div className="stat-card">
            <span className="stat-number">{dishes.length}</span>
            <span className="stat-label">Total Dishes</span>
          </div>
          <div className="stat-card stat-green">
            <span className="stat-number">{publishedCount}</span>
            <span className="stat-label">Published</span>
          </div>
          <div className="stat-card stat-gray">
            <span className="stat-number">{unpublishedCount}</span>
            <span className="stat-label">Unpublished</span>
          </div>
        </div>

        <div className="filter-bar">
          {['all', 'published', 'unpublished'].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              <span className="filter-count">
                {f === 'all' ? dishes.length : f === 'published' ? publishedCount : unpublishedCount}
              </span>
            </button>
          ))}
        </div>

        {loading && (
          <div className="center-msg">
            <div className="spinner"></div>
            <p>Loading dishes...</p>
          </div>
        )}

        {error && (
          <div className="error-box">⚠️ {error}</div>
        )}

        {!loading && !error && (
          <div className="dish-grid">
            {filtered.length === 0 ? (
              <div className="empty-msg">No dishes found for this filter.</div>
            ) : (
              filtered.map(dish => (
                <DishCard key={dish.dishId} dish={dish} onToggle={handleToggle} />
              ))
            )}
          </div>
        )}
      </main>

      {notification && (
        <div className={`toast toast-${notification.type}`}>
          {notification.type === 'error' ? '❌' : notification.type === 'info' ? '🔔' : '✅'} {notification.msg}
        </div>
      )}
    </div>
  );
}

export default App;
