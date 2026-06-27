import { useState } from 'react';
import MenuItem from '../MenuItem/MenuItem';
import { SkeletonCard } from '../../common/Skeleton/Skeleton';
import useMenuPagination from '../../../hooks/useMenuPagination';
import styles from './MenuList.module.css';

const CATEGORIES = [
  { label: 'All',     emoji: '🍽️' },
  { label: 'Pizza',   emoji: '🍕' },
  { label: 'Burger',  emoji: '🍔' },
  { label: 'Sushi',   emoji: '🍣' },
  { label: 'Pasta',   emoji: '🍝' },
  { label: 'Dessert', emoji: '🍰' },
  { label: 'Drinks',  emoji: '🥤' },
  { label: 'Salad',   emoji: '🥗' },
  { label: 'Wrap',    emoji: '🌯' },
];

const MenuList = () => {
  const [category, setCategory] = useState('All');
  const [search, setSearch]     = useState('');

  const { items, loading, error, page, pages, total, setPage } = useMenuPagination(category);

  const handleCategory = (cat) => {
    setCategory(cat);
    setSearch('');
  };

  const handlePageChange = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filtered = search.trim()
    ? items.filter(i =>
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.description.toLowerCase().includes(search.toLowerCase())
      )
    : items;

  // Build page numbers array with ellipsis
  const getPageNumbers = () => {
    if (pages <= 5) return Array.from({ length: pages }, (_, i) => i + 1);
    if (page <= 3) return [1, 2, 3, 4, '...', pages];
    if (page >= pages - 2) return [1, '...', pages - 3, pages - 2, pages - 1, pages];
    return [1, '...', page - 1, page, page + 1, '...', pages];
  };

  return (
    <div className={styles.page} data-testid="menu-section">

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h1>Hungry? 🤤<br />We've got you.</h1>
          <p>Order food you love, delivered fast</p>
        </div>
        <div className={styles.heroEmoji}>🍕</div>
      </div>

      {/* Search */}
      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search for dishes..."
          data-testid="menu-search"
        />
        {search && (
          <button className={styles.clearSearch} onClick={() => setSearch('')} data-testid="clear-search-btn">✕</button>
        )}
      </div>

      {/* Categories */}
      <div className={styles.categories}>
        {CATEGORIES.map(c => (
          <button
            key={c.label}
            className={[styles.catBtn, category === c.label ? styles.active : ''].join(' ')}
            onClick={() => handleCategory(c.label)}
            data-testid={`category-${c.label.toLowerCase()}`}
          >
            {c.emoji} {c.label}
          </button>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className={styles.center}>
          <span className={styles.icon}>😕</span>
          <h3>Could not load menu</h3>
          <p>{error}</p>
        </div>
      )}

      {/* Skeleton */}
      {loading && (
        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Grid */}
      {!loading && filtered.length > 0 && (
        <>
          <p className={styles.count}>
            {search
              ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${search}"`
              : `Showing ${items.length} of ${total} items`
            }
          </p>
          <div className={styles.grid} data-testid="menu-grid">
            {filtered.map(item => <MenuItem key={item._id} item={item} />)}
          </div>
        </>
      )}

      {/* No search results */}
      {!loading && search && filtered.length === 0 && (
        <div className={styles.center}>
          <span className={styles.icon}>🍽️</span>
          <h3>No results for "{search}"</h3>
          <p>Try a different keyword</p>
        </div>
      )}

      {/* Pagination */}
      {!search && pages > 1 && !loading && (
        <div className={styles.pagination} data-testid="pagination">
          {/* Prev */}
          <button
            className={styles.pageBtn}
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
          >
            ← Prev
          </button>

          {/* Page numbers */}
          {getPageNumbers().map((p, i) =>
            p === '...'
              ? <span key={`dot-${i}`} className={styles.dots}>...</span>
              : (
                <button
                  key={p}
                  className={[styles.pageNum, page === p ? styles.activePage : ''].join(' ')}
                  onClick={() => handlePageChange(p)}
                  aria-label={`Page ${p}`}
                  aria-current={page === p ? 'page' : undefined}
                >
                  {p}
                </button>
              )
          )}

          {/* Next */}
          <button
            className={styles.pageBtn}
            onClick={() => handlePageChange(page + 1)}
            disabled={page === pages}
            aria-label="Next page"
          >
            Next →
          </button>
        </div>
      )}

    </div>
  );
};

export default MenuList;
