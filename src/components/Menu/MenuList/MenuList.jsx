import { useEffect, useRef, useState } from 'react';
import MenuItem from '../MenuItem/MenuItem';
import { SkeletonCard } from '../../common/Skeleton/Skeleton';
import useInfiniteMenu from '../../../hooks/useInfiniteMenu';
import { menuService } from '../../../services/api';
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
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const { items, loading, error, hasMore, total, loadMore } = useInfiniteMenu(category);

  const sentinelRef = useRef(null);

  // IntersectionObserver — trigger loadMore when sentinel enters viewport
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) loadMore(); },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore]);

  const handleCategory = (cat) => {
    setCategory(cat);
    setSearch('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const filtered = search.trim()
    ? items.filter(i =>
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.description.toLowerCase().includes(search.toLowerCase())
      )
    : items;

  useEffect(() => {
    const query = search.trim();
    if (!query) { setSuggestions([]); return undefined; }

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const params = { search: query, limit: 5 };
        if (category !== 'All') params.category = category;
        const res = await menuService.getAll(params);
        if (!cancelled) setSuggestions(res.data);
      } catch {
        if (!cancelled) setSuggestions([]);
      }
    }, 180);

    return () => { cancelled = true; clearTimeout(timer); };
  }, [category, search]);

  const handleSuggestionSelect = (itemName) => {
    setSearch(itemName);
    setShowSuggestions(false);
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
      <div className={styles.searchArea}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => { window.setTimeout(() => setShowSuggestions(false), 120); }}
            placeholder="Search for dishes..."
            autoComplete="off"
            data-testid="menu-search"
          />
          {search && (
            <button
              type="button"
              className={styles.clearSearch}
              onClick={() => { setSearch(''); setSuggestions([]); setShowSuggestions(false); }}
              data-testid="clear-search-btn"
            >
              ✕
            </button>
          )}
        </div>

        {showSuggestions && search.trim() && suggestions.length > 0 && (
          <div className={styles.suggestionList} data-testid="search-suggestions">
            {suggestions.map(item => (
              <button
                key={item._id}
                type="button"
                className={styles.suggestionItem}
                onMouseDown={() => handleSuggestionSelect(item.name)}
              >
                <span className={styles.suggestionName}>{item.name}</span>
                <span className={styles.suggestionMeta}>{item.category}</span>
              </button>
            ))}
          </div>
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

      {/* Initial skeleton (first load only) */}
      {loading && items.length === 0 && (
        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Grid */}
      {filtered.length > 0 && (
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

      {/* Sentinel + loading more indicator */}
      {!search && (
        <div ref={sentinelRef} className={styles.sentinel}>
          {loading && items.length > 0 && (
            <div className={styles.loadingMore}>
              <div className={styles.spinner} />
              <span>Loading more...</span>
            </div>
          )}
          {!hasMore && items.length > 0 && !loading && (
            <p className={styles.endMsg}>You've seen it all 🎉</p>
          )}
        </div>
      )}

    </div>
  );
};

export default MenuList;
