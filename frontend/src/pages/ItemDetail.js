import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import "../styles/global.css";
function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3001/api/items/' + id, { cache: 'no-store' })
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(setItem)
      .catch(() => navigate('/'));
  }, [id, navigate]);


  if (!item) return <p>Loading...</p>;

  return (
    <>
    <h2 className="text-center heading-colored"> Item Details</h2>
  
    <div className="item-details-box">
      <h3 className="item-name">{item.name}</h3>
  
      <p className="detail-row">
        <strong className="icon-label">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="20"
            width="20"
            viewBox="0 0 24 24"
          >
            <path fill="currentColor" d="M12 2 2 7l10 5 10-5z" />
            <path fill="currentColor" d="m2 17 10 5 10-5M2 12l10 5 10-5" />
          </svg>
          Category:
        </strong>{' '}
        <span className="text-highlight">{item.category}</span>
      </p>
  
      <p className="detail-row">
        <strong className="icon-label">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="20"
            width="20"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 1C5.93 1 1 5.93 1 12s4.93 11 11 11 11-4.93 11-11S18.07 1 12 1zm.75 17.5h-1.5v-1.5h1.5v1.5zm2.68-5.6c-.27.47-.81.83-1.68 1.1v.5h-1.5v-.5c-1.39-.35-2-1.01-2-2.1h1.5c0 .6.45 1 1.25 1s1.25-.4 1.25-1c0-.48-.4-.8-1.28-1.08-1.21-.4-2.47-.95-2.47-2.32 0-1.06.76-1.83 2-2.1v-.5h1.5v.5c1.24.27 1.89 1.02 1.89 2.09h-1.5c0-.49-.34-.89-.9-.89-.63 0-1.05.32-1.05.87 0 .51.41.78 1.39 1.09 1.45.45 2.36 1.03 2.36 2.33z" />
          </svg>
          Price:
        </strong>{' '}
        <span className="text-highlight">${item.price}</span>
      </p>
    </div>
  </>
  

  );
}

export default ItemDetail;