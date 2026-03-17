import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronLeft, ChevronRight, X } from 'lucide-react';
import useScrollTop from '../hooks/useScrollTop';
import { getProducts } from '../services/api';
import type { Product, ProductsResponse } from '../types';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const categories = ['All', 'Lips', 'Eyes', 'Face', 'Skincare', 'Tools', 'Sets'];

const priceRanges = [
  { label: 'All', min: undefined, max: undefined },
  { label: 'Under $25', min: 0, max: 25 },
  { label: '$25 \u2013 $50', min: 25, max: 50 },
  { label: '$50 \u2013 $100', min: 50, max: 100 },
  { label: '$100+', min: 100, max: undefined },
];

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Top Rated', value: 'rating' },
];

// Sort values match server's switch-case directly
const sortMapping: Record<string, string> = {
  newest: 'newest',
  price_asc: 'price_asc',
  price_desc: 'price_desc',
  rating: 'rating',
};

const Shop: React.FC = () => {
  useScrollTop();

  const { category } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [sort, setSort] = useState('newest');
  const [priceRange, setPriceRange] = useState(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeCategory = category || 'All';

  useEffect(() => {
    setPage(1);
  }, [category, searchQuery, sort, priceRange]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params: Record<string, unknown> = {
          page,
          limit: 12,
          sort: sortMapping[sort] || '-createdAt',
        };
        if (activeCategory !== 'All') {
          params.category = activeCategory;
        }
        if (searchQuery) {
          params.search = searchQuery;
        }
        const selectedRange = priceRanges[priceRange];
        if (selectedRange.min !== undefined) {
          params.minPrice = selectedRange.min;
        }
        if (selectedRange.max !== undefined) {
          params.maxPrice = selectedRange.max;
        }
        const data: ProductsResponse = await getProducts(
          params as Record<string, number | string>
        );
        setProducts(data.products);
        setTotalPages(data.pages);
        setTotalProducts(data.total);
      } catch {
        setProducts([]);
        setTotalPages(1);
        setTotalProducts(0);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeCategory, searchQuery, sort, page, priceRange]);

  const pageTitle = searchQuery
    ? `Search: \u201C${searchQuery}\u201D`
    : activeCategory !== 'All'
    ? `Shop \u2014 ${activeCategory}`
    : 'Shop';

  return (
    <div className="shop-page">
      <div className="page-header">
        <h1>{pageTitle}</h1>
        {searchQuery && (
          <p>Showing results for &quot;{searchQuery}&quot;</p>
        )}
      </div>

      <div className="container">
        <div className="shop-layout">
          {/* Mobile filter toggle */}
          <button
            className="shop-mobile-filter-btn"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>

          {/* Sidebar */}
          <aside className={`shop-sidebar${mobileFiltersOpen ? ' open' : ''}`}>
            <div className="shop-sidebar-header">
              <h3>Filters</h3>
              <button
                className="shop-sidebar-close"
                onClick={() => setMobileFiltersOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="shop-filter-group">
              <h4 className="shop-filter-title">Categories</h4>
              <ul className="shop-filter-list">
                {categories.map((cat) => (
                  <li key={cat}>
                    <Link
                      to={cat === 'All' ? '/shop' : `/shop/${cat}`}
                      className={`shop-filter-link${activeCategory === cat ? ' active' : ''}`}
                      onClick={() => setMobileFiltersOpen(false)}
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shop-filter-group">
              <h4 className="shop-filter-title">Price Range</h4>
              <ul className="shop-filter-list">
                {priceRanges.map((range, index) => (
                  <li key={range.label}>
                    <button
                      className={`shop-filter-link${priceRange === index ? ' active' : ''}`}
                      onClick={() => {
                        setPriceRange(index);
                        setMobileFiltersOpen(false);
                      }}
                    >
                      {range.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Mobile overlay */}
          {mobileFiltersOpen && (
            <div
              className="shop-sidebar-overlay"
              onClick={() => setMobileFiltersOpen(false)}
            />
          )}

          {/* Main content */}
          <div className="shop-main">
            <div className="shop-toolbar">
              <span className="shop-product-count">
                Showing {products.length} of {totalProducts} products
              </span>
              <div className="shop-sort">
                <label htmlFor="sort-select">Sort by:</label>
                <div className="shop-sort-select-wrapper">
                  <select
                    id="sort-select"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="shop-sort-select"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="loader">
                <div className="spinner" />
              </div>
            ) : products.length === 0 ? (
              <div className="empty-state">
                <h2>No Products Found</h2>
                <p>
                  {searchQuery
                    ? `We could not find any products matching \u201C${searchQuery}\u201D. Try a different search term.`
                    : 'No products available in this category right now. Check back soon!'}
                </p>
                <Link to="/shop" className="btn btn-primary">
                  View All Products
                </Link>
              </div>
            ) : (
              <>
                <div className="shop-product-grid">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="shop-pagination">
                    <button
                      className="shop-pagination-btn"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                    >
                      <ChevronLeft size={16} />
                      Previous
                    </button>
                    <div className="shop-pagination-numbers">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <button
                          key={p}
                          className={`shop-pagination-number${p === page ? ' active' : ''}`}
                          onClick={() => setPage(p)}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                    <button
                      className="shop-pagination-btn"
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                    >
                      Next
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
