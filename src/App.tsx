import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  BOTANICAL_INSPIRATIONS,
  CATEGORIES,
  EDITORIAL_IMAGES,
  POLICIES,
  PRODUCTS,
  getIngredientTokens,
  getUniqueIngredients,
  getUniqueSizes,
  type Product,
  type ProductCategory,
} from './data/products';
import { ProductVisual } from './components/ProductVisual';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BagDrawer, type BagLineItem } from './components/BagDrawer';

type SortOption = 'default' | 'az' | 'za';

const BAG_STORAGE_KEY = 'zurea_concept_bag_v1';

function loadInitialBag(): Record<number, number> {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const validIds = new Set(PRODUCTS.map((p) => p.id));
    const clean: Record<number, number> = {};
    for (const [key, value] of Object.entries(parsed)) {
      const id = Number(key);
      if (validIds.has(id) && typeof value === 'number' && value > 0) {
        clean[id] = Math.floor(value);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export default function App() {
  const [showNotice, setShowNotice] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Filter & sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedIngredient, setSelectedIngredient] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  // Modals & bag state
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<Record<number, number>>(loadInitialBag);
  const [checkoutPreviewed, setCheckoutPreviewed] = useState(false);

  // Policy accordion state
  const [openPolicyId, setOpenPolicyId] = useState<string | null>('terms');

  // Resilient editorial image fallbacks
  const [heroImgError, setHeroImgError] = useState(false);
  const [storyImgError, setStoryImgError] = useState(false);
  const [spaImgError, setSpaImgError] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota or restricted iframe errors
    }
  }, [bag]);

  const ingredientOptions = useMemo(() => getUniqueIngredients(), []);
  const sizeOptions = useMemo(() => getUniqueSizes(), []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = PRODUCTS.filter((product) => {
      const matchesQuery =
        !q ||
        `${product.name} ${product.ingredient} ${product.category}`
          .toLowerCase()
          .includes(q);
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesIngredient =
        selectedIngredient === 'All' ||
        getIngredientTokens(product.ingredient).includes(selectedIngredient);
      const matchesSize = selectedSize === 'All' || product.size === selectedSize;

      return matchesQuery && matchesCategory && matchesIngredient && matchesSize;
    });

    if (sortBy === 'az') {
      return [...matched].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'za') {
      return [...matched].sort((a, b) => b.name.localeCompare(a.name));
    }
    return [...matched].sort((a, b) => a.featuredOrder - b.featuredOrder);
  }, [searchQuery, selectedCategory, selectedIngredient, selectedSize, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedIngredient !== 'All' ||
    selectedSize !== 'All' ||
    sortBy !== 'default';

  const bagItems: BagLineItem[] = useMemo(() => {
    const items: BagLineItem[] = [];
    for (const [idStr, quantity] of Object.entries(bag)) {
      const product = PRODUCTS.find((p) => p.id === Number(idStr));
      if (product && quantity > 0) {
        items.push({ product, quantity });
      }
    }
    return items;
  }, [bag]);

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedIngredient('All');
    setSelectedSize('All');
    setSortBy('default');
  };

  const handleAddToBag = (productId: number, amount = 1, openDrawerAfter = false) => {
    setBag((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + amount,
    }));
    setCheckoutPreviewed(false);
    if (openDrawerAfter) {
      setBagOpen(true);
    }
  };

  const handleDecrementBag = (productId: number) => {
    setBag((prev) => {
      const nextQty = (prev[productId] || 0) - 1;
      const next = { ...prev };
      if (nextQty > 0) {
        next[productId] = nextQty;
      } else {
        delete next[productId];
      }
      return next;
    });
    setCheckoutPreviewed(false);
  };

  const handleRemoveFromBag = (productId: number) => {
    setBag((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
    setCheckoutPreviewed(false);
  };

  const handleClearBag = () => {
    setBag({});
    setCheckoutPreviewed(false);
  };

  const handleFilterByBotanical = (ingredientKey: string) => {
    setSelectedCategory('All');
    setSelectedSize('All');
    setSearchQuery('');
    setSelectedIngredient(ingredientKey);
    const shopSection = document.getElementById('shop');
    shopSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreFromBag = () => {
    setBagOpen(false);
    const shopSection = document.getElementById('shop');
    shopSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="home" className="min-h-screen bg-[#F6F1E9] text-[#6E6D62]">
      {/* Slim dismissible educational concept notice */}
      {showNotice && (
        <div className="bg-[#3F4B37] text-[#F6F1E9]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-xs sm:px-8">
            <span className="w-5 shrink-0" aria-hidden="true" />
            <p className="text-center tracking-wide text-[#F6F1E9]/95">
              Aureva Zanzibar Resort · Educational Concept Store
            </p>
            <button
              type="button"
              onClick={() => setShowNotice(false)}
              aria-label="Dismiss educational concept notice"
              className="flex h-5 w-5 shrink-0 items-center justify-center text-[#F6F1E9]/80 transition-colors duration-150 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#2A241E]/12 bg-[#F6F1E9]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-5 sm:h-20 sm:px-8">
          {/* Zone 1: Original ZURÉA SVG logo */}
          <a
            href="#home"
            aria-label="ZURÉA — Tanzanian Botanics home"
            className="flex shrink-0 items-center transition-opacity duration-150 hover:opacity-80"
          >
            <img
              src={`${import.meta.env.BASE_URL}zurea.svg`}
              alt="ZURÉA Tanzanian Botanics"
              width={800}
              height={400}
              className="h-14 w-auto sm:h-16"
            />
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 text-sm text-[#66675B] md:flex"
          >
            <a
              href="#shop"
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#3F4B37] hover:underline hover:decoration-[#3F4B37]/40 hover:underline-offset-8"
            >
              Collection
            </a>
            <a
              href="#story"
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#3F4B37] hover:underline hover:decoration-[#3F4B37]/40 hover:underline-offset-8"
            >
              Our Story
            </a>
            <a
              href="#ingredients"
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#3F4B37] hover:underline hover:decoration-[#3F4B37]/40 hover:underline-offset-8"
            >
              Ingredients
            </a>
            <a
              href="#spa"
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#3F4B37] hover:underline hover:decoration-[#3F4B37]/40 hover:underline-offset-8"
            >
              Spa
            </a>
            <a
              href="#policies"
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#3F4B37] hover:underline hover:decoration-[#3F4B37]/40 hover:underline-offset-8"
            >
              Policies
            </a>
          </nav>

          {/* Zone 3: Primary action (Bag) + mobile menu toggle on small screens */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileNavOpen}
              className="flex h-10 w-10 items-center justify-center border border-[#2A241E]/15 text-[#66675B] transition-colors duration-150 hover:bg-[#EAE0D0] hover:text-[#3F4B37] md:hidden"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setCheckoutPreviewed(false);
                setBagOpen(true);
              }}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap bg-[#3F4B37] px-4 text-sm font-medium text-[#F6F1E9] transition-colors duration-150 hover:bg-[#2E3828]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="tabular-nums">Bag ({totalBagCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileNavOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-[#2A241E]/12 bg-[#FBF8F3] px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm text-[#66675B]">
              {[
                { label: 'Collection', href: '#shop' },
                { label: 'Our Story', href: '#story' },
                { label: 'Ingredients', href: '#ingredients' },
                { label: 'Spa', href: '#spa' },
                { label: 'Policies', href: '#policies' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="py-1.5 text-[#66675B] transition-colors hover:text-[#3F4B37]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Storefront Editorial Split Hero */}
        <section className="border-b border-[#2A241E]/12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:col-span-6 lg:py-20 lg:pr-14">
              <p className="text-xs font-medium tracking-[0.14em] text-[#3F4B37]">
                Aureva Zanzibar · Tanzanian Botanics
              </p>

              <h1 className="mt-5 font-serif text-5xl font-normal leading-[1.02] tracking-[0.06em] text-[#66675B] sm:text-6xl lg:text-[4.5rem]">
                ZURÉA
              </h1>

              <p className="mt-4 font-serif text-2xl italic leading-snug text-[#747368] sm:text-3xl">
                Naturally irresistible.
              </p>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#6E6D62]">
                An imagined skincare collection inspired by Tanzania and the art of slowing down.
                Sixteen concept formulations across face, body, hands, and bath.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href="#shop"
                  className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap bg-[#3F4B37] px-7 text-sm font-medium text-[#F6F1E9] transition-colors duration-150 hover:bg-[#2E3828]"
                >
                  <span>Explore the collection</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#story"
                  className="whitespace-nowrap py-2 text-sm font-medium text-[#66675B] underline decoration-[#66675B]/35 underline-offset-8 transition-colors duration-150 hover:text-[#3F4B37] hover:decoration-[#3F4B37]"
                >
                  Read our story
                </a>
              </div>
            </div>

            <div className="relative min-h-[340px] bg-[#EAE0D0] sm:min-h-[440px] lg:col-span-6 lg:min-h-[580px] lg:border-l lg:border-[#2A241E]/12">
              {!heroImgError ? (
                <img
                  src={EDITORIAL_IMAGES.hero}
                  alt="ZURÉA Baobab Facial Oil amber dropper bottle resting on travertine stone beside a baobab pod"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-10">
                  <ProductVisual product={PRODUCTS[0]} className="max-w-lg" eager />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Featured Collection Catalog */}
        <section id="shop" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col justify-between gap-4 border-b border-[#2A241E]/12 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#3F4B37]">
                The Collection
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal leading-tight text-[#66675B] sm:text-5xl">
                Considered by nature.
              </h2>
            </div>
            <p
              aria-live="polite"
              className="text-sm text-[#6E6D62] tabular-nums"
            >
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          {/* Interactive Category Tabs + Search & Secondary Filters */}
          <div className="mt-8 space-y-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              {/* Interactive Category Filter Buttons */}
              <div
                role="tablist"
                aria-label="Filter by category"
                className="flex flex-wrap items-center gap-1.5 bg-[#EAE0D0]/65 p-1"
              >
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`h-9 shrink-0 whitespace-nowrap px-4 text-sm transition-colors duration-150 ${
                        active
                          ? 'bg-[#FBF8F3] font-medium text-[#66675B] shadow-xs'
                          : 'text-[#605F54] hover:text-[#3F4B37]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Search input */}
              <div className="relative w-full lg:w-80">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#66675B]" />
                <input
                  id="search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Find a product or botanical"
                  aria-label="Search products"
                  className="h-11 w-full border border-[#2A241E]/20 bg-[#FBF8F3] pr-4 pl-10 text-sm text-[#66675B] placeholder:text-[#747368] transition-colors duration-150 focus:border-[#3F4B37] focus:outline-none"
                />
              </div>
            </div>

            {/* Ingredient, Size, Sort, Clear Controls */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-end lg:gap-4">
              <label className="flex flex-col gap-1.5 text-xs text-[#6E6D62]">
                <span>Ingredient inspiration</span>
                <select
                  value={selectedIngredient}
                  onChange={(event) => setSelectedIngredient(event.target.value)}
                  className="h-10 min-w-[180px] border border-[#2A241E]/20 bg-[#FBF8F3] px-3 text-sm text-[#66675B] focus:border-[#3F4B37] focus:outline-none"
                >
                  <option value="All">All botanicals</option>
                  {ingredientOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-xs text-[#6E6D62]">
                <span>Proposed size</span>
                <select
                  value={selectedSize}
                  onChange={(event) => setSelectedSize(event.target.value)}
                  className="h-10 min-w-[140px] border border-[#2A241E]/20 bg-[#FBF8F3] px-3 text-sm text-[#66675B] focus:border-[#3F4B37] focus:outline-none"
                >
                  <option value="All">All sizes</option>
                  {sizeOptions.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-xs text-[#6E6D62]">
                <span>Sort</span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortOption)}
                  className="h-10 min-w-[160px] border border-[#2A241E]/20 bg-[#FBF8F3] px-3 text-sm text-[#66675B] focus:border-[#3F4B37] focus:outline-none"
                >
                  <option value="default">Featured</option>
                  <option value="az">Name A–Z</option>
                  <option value="za">Name Z–A</option>
                </select>
              </label>

              <button
                type="button"
                onClick={handleClearFilters}
                disabled={!hasActiveFilters}
                className="h-10 shrink-0 whitespace-nowrap border border-[#2A241E]/20 px-4 text-sm text-[#66675B] transition-colors duration-150 hover:bg-[#EAE0D0] hover:text-[#3F4B37] disabled:cursor-not-allowed disabled:opacity-45 lg:ml-auto"
              >
                Clear filters
              </button>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-12 border border-[#2A241E]/12 bg-[#FBF8F3] px-6 py-16 text-center">
              <p className="font-serif text-2xl text-[#66675B]">No matching products.</p>
              <p className="mt-2 text-sm text-[#747368]">
                Try broadening your search or clearing the active botanical and size filters.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-6 bg-[#3F4B37] px-6 py-2.5 text-sm font-medium text-[#F6F1E9] transition-colors duration-150 hover:bg-[#2E3828]"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const qtyInBag = bag[product.id] || 0;
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="block w-full overflow-hidden border border-[#2A241E]/10 bg-[#EAE0D0] text-left"
                      aria-label={`View details for ${product.name}`}
                    >
                      <ProductVisual product={product} />
                    </button>

                    <div className="mt-4 flex flex-1 flex-col">
                      {/* Unboxed clean metadata line */}
                      <div className="flex items-center gap-1.5 text-xs text-[#6E6D62]">
                        <span className="tabular-nums">{product.size}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>Price TBC</span>
                      </div>

                      <h3 className="mt-1.5 font-serif text-[1.45rem] font-normal leading-snug text-[#66675B]">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-left transition-colors duration-150 hover:text-[#3F4B37]"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="mt-1 text-xs text-[#6E6D62]">
                        Inspired by {product.ingredient}
                      </p>

                      <div className="mt-4 flex items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="h-10 flex-1 whitespace-nowrap border border-[#66675B]/35 bg-transparent px-4 text-xs font-medium text-[#66675B] transition-colors duration-150 hover:border-[#3F4B37]/60 hover:bg-[#EAE0D0]/60 hover:text-[#3F4B37]"
                        >
                          View details
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAddToBag(product.id, 1, true)}
                          className="h-10 flex-1 whitespace-nowrap bg-[#3F4B37] px-4 text-xs font-medium text-[#F6F1E9] transition-colors duration-150 hover:bg-[#2E3828]"
                        >
                          {qtyInBag > 0 ? `Add to bag (${qtyInBag})` : 'Add to bag'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Story & Botanical Ingredient Inspiration */}
        <section
          id="story"
          className="border-y border-[#2A241E]/12 bg-[#FBF8F3]"
        >
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="overflow-hidden border border-[#2A241E]/10 bg-[#EAE0D0] lg:col-span-6">
                {!storyImgError ? (
                  <img
                    src={EDITORIAL_IMAGES.botanics}
                    alt="Still life of Tanzanian botanicals including split baobab fruit, fresh moringa leaves, hibiscus petals, and Zanzibar cloves on natural linen"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setStoryImgError(true)}
                    className="h-full min-h-[300px] w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] items-center justify-center bg-[#EAE0D0] p-10">
                    <span className="font-serif text-4xl italic text-[#66675B]">
                      Tanzanian Botanics
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium tracking-[0.14em] text-[#3F4B37]">
                  Our Story
                </p>
                <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#66675B] sm:text-5xl">
                  Rooted in place. Open to discovery.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#747368]">
                  Inspired by Tanzania&apos;s botanical heritage and Aureva&apos;s private nature
                  retreat, ZURÉA imagines a slower, more considered everyday ritual. Every vessel
                  and sensory note draws quietly from the island coastline and mainland groves.
                </p>

                <div
                  id="ingredients"
                  className="mt-10 border-t border-[#2A241E]/12 pt-8 scroll-mt-24"
                >
                  <p className="text-xs font-medium tracking-[0.14em] text-[#3F4B37]">
                    Ingredient Inspiration
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#66675B] sm:text-3xl">
                    From nature, with care.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#747368]">
                    Baobab, moringa, coconut, aloe, hibiscus, and Zanzibar spices inspire this
                    concept collection. Actual ingredient lists (INCI), sourcing, suitability, and
                    allergen information are pending formulation and safety assessment.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Botanical Inspiration Index */}
            <div className="mt-14 grid grid-cols-1 border-t border-[#2A241E]/12 sm:grid-cols-2 lg:grid-cols-3">
              {BOTANICAL_INSPIRATIONS.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between border-b border-[#2A241E]/12 py-6 sm:odd:pr-8 sm:even:pl-8 lg:px-6 lg:first:pl-0 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-serif text-2xl font-normal text-[#66675B]">
                        {item.name}
                      </h4>
                      <span className="font-serif text-sm italic text-[#747368]">
                        {item.latinName}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#747368]">{item.note}</p>
                  </div>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => handleFilterByBotanical(item.filterKey)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3F4B37] underline decoration-[#3F4B37]/35 underline-offset-4 transition-colors duration-150 hover:text-[#2E3828]"
                    >
                      <span>View {item.name.split(' ')[0]} concepts</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Aureva Zanzibar Resort Spa Showcase */}
        <section id="spa" className="relative overflow-hidden bg-[#2E3828] text-[#F6F1E9]">
          {!spaImgError && (
            <img
              src={EDITORIAL_IMAGES.spa}
              alt="Open-air coral stone spa pavilion overlooking the Zanzibar coastline at Aureva Resort"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setSpaImgError(true)}
              className="absolute inset-0 h-full w-full object-cover opacity-65"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1F261B]/85 via-[#1F261B]/60 to-[#1F261B]/45"
            aria-hidden="true"
          />

          <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 py-24 text-center sm:px-8 sm:py-32">
            <p className="text-xs font-medium tracking-[0.16em] text-[#EAE0D0]">
              At Aureva Zanzibar Resort
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-wide text-[#F6F1E9] sm:text-6xl">
              A moment to pause.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F6F1E9]/90">
              Discover the imagined ZURÉA spa ritual at our private nature retreat — where coastal
              stone, ocean air, and unhurried botanical care meet.
            </p>
            <a
              href="#shop"
              className="mt-9 inline-flex h-12 items-center gap-2.5 whitespace-nowrap border border-[#F6F1E9]/80 bg-[#F6F1E9]/10 px-7 text-sm font-medium text-[#F6F1E9] backdrop-blur-xs transition-colors duration-150 hover:bg-[#F6F1E9] hover:text-[#2A241E]"
            >
              <span>Discover the collection</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* Information & Policies */}
        <section id="policies" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#3F4B37]">
                Concept Store Disclosures
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal leading-tight text-[#66675B] sm:text-4xl">
                Information &amp; policies
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6E6D62]">
                ZURÉA is an educational concept prototype created for Aureva Zanzibar Resort. No
                orders, payments, or customer details are processed on this site.
              </p>
            </div>

            <div className="border-t border-[#2A241E]/15 lg:col-span-7">
              {POLICIES.map((policy) => {
                const isOpen = openPolicyId === policy.id;
                return (
                  <div key={policy.id} className="border-b border-[#2A241E]/15">
                    <button
                      type="button"
                      onClick={() => setOpenPolicyId(isOpen ? null : policy.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-150 hover:text-[#3F4B37]"
                    >
                      <span className="font-serif text-2xl font-normal text-[#66675B]">
                        {policy.title}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#66675B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-6 text-sm leading-relaxed text-[#6E6D62]">{policy.body}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#2A241E]/12 bg-[#EAE0D0]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
          <a
            href="#home"
            aria-label="ZURÉA — Tanzanian Botanics home"
            className="inline-flex shrink-0 items-center transition-opacity duration-150 hover:opacity-80"
          >
            <img
              src={`${import.meta.env.BASE_URL}zurea.svg`}
              alt="ZURÉA Tanzanian Botanics"
              width={800}
              height={400}
              className="h-20 w-auto sm:h-24"
            />
          </a>

          <p className="text-xs text-[#605F54]">Educational concept · Not a live store</p>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#5B5D51]">
            <a href="#shop" className="hover:text-[#3F4B37] hover:underline hover:underline-offset-4">
              Collection
            </a>
            <a href="#story" className="hover:text-[#3F4B37] hover:underline hover:underline-offset-4">
              Our Story
            </a>
            <a href="#spa" className="hover:text-[#3F4B37] hover:underline hover:underline-offset-4">
              Spa
            </a>
            <a href="#policies" className="hover:text-[#3F4B37] hover:underline hover:underline-offset-4">
              Policies &amp; FAQ
            </a>
          </div>
        </div>
      </footer>

      {/* Product Detail Dialog */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={(productId, qty) => handleAddToBag(productId, qty, false)}
      />

      {/* Slide-Over Bag Drawer */}
      <BagDrawer
        open={bagOpen}
        items={bagItems}
        totalCount={totalBagCount}
        checkoutPreviewed={checkoutPreviewed}
        onClose={() => setBagOpen(false)}
        onIncrement={(id) => handleAddToBag(id, 1, false)}
        onDecrement={handleDecrementBag}
        onRemove={handleRemoveFromBag}
        onClearBag={handleClearBag}
        onPreviewCheckout={() => setCheckoutPreviewed(true)}
        onExploreCollection={handleExploreFromBag}
      />
    </div>
  );
}
