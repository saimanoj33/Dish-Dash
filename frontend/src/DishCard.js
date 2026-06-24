import React, { useState } from 'react';

function DishCard({ dish, onToggle }) {
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    await onToggle(dish.dishId);
    setLoading(false);
  };

  return (
    <div className={`dish-card ${dish.isPublished ? 'published' : 'unpublished'}`}>
      <div className="dish-image-wrapper">
        <img
          src={dish.imageUrl}
          alt={dish.dishName}
          className="dish-image"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x250?text=No+Image'; }}
        />
        <span className={`status-badge ${dish.isPublished ? 'badge-published' : 'badge-unpublished'}`}>
          {dish.isPublished ? '● Published' : '○ Unpublished'}
        </span>
      </div>
      <div className="dish-info">
        <h3 className="dish-name">{dish.dishName}</h3>
        <p className="dish-id">ID: #{dish.dishId}</p>
        <button
          className={`toggle-btn ${dish.isPublished ? 'btn-unpublish' : 'btn-publish'}`}
          onClick={handleToggle}
          disabled={loading}
        >
          {loading ? 'Updating...' : dish.isPublished ? 'Unpublish' : 'Publish'}
        </button>
      </div>
    </div>
  );
}

export default DishCard;
