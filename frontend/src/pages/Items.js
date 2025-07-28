import React, { useEffect, useState } from 'react';
import { FixedSizeList as List } from 'react-window';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';
import "../styles/global.css";
const PAGE_SIZE = 10;

function Items() {
  const { items, total, fetchItems } = useData();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchItems(query, page, PAGE_SIZE);
      setLoading(false);
    };
    load();
  }, [query, page]);

  const handleSearch = (e) => {
    setQuery(e.target.value);
    setPage(1);
  };

  const pageCount = Math.ceil(total / PAGE_SIZE);

  return (
    <div className="items-container">
      <h1 className="heading"> Items List</h1>


      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search items..."
          value={query}
          onChange={handleSearch}
          className="search-box"
        />
      </div>
      <div className="list-wrapper">
        {loading ? (
          <p className="loading">Loading...</p>
        ) : items.length ? (
          <List
            className="virtual-list"
            height={400}
            itemCount={items.length}
            itemSize={60}
            width="100%"
          >
            {({ index, style }) => (
              <div
                key={items[index].id}
                style={style}
                className="item-row"
              >
                <Link to={`/items/${items[index].id}`} className="item-link" title={items[index].name}>
                  {items[index].name}
                </Link>
              </div>
            )}
          </List>

        ) : (
          <p className="no-items">No items found.</p>
        )}
      </div>

      <div className="pagination">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          id="prevBtn"
          className="pagination-btn"
        >
          ◀ Prev
        </button>

        <span className="pagination-info" id="paginationInfo">
          Page <strong>{page}</strong> of <strong>{pageCount}</strong>
        </span>

        <button
          disabled={(page * PAGE_SIZE) >= total}
          onClick={() => setPage((p) => p + 1)}
          className="pagination-btn"
          id="nextBtn"
        >
          Next ▶
        </button>
      </div>
    </div>

  );
}

export default Items;

