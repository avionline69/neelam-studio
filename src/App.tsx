import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  Check,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  FileBadge2,
  Globe,
  HeartHandshake,
  Home,
  ImageOff,
  IndianRupee,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  ALL_STATIONERY_ITEMS,
  FEATURED_BRANDS,
  HERO_ASSET,
  HOW_IT_WORKS_STEPS,
  ONLINE_SERVICES,
  PASSPORT_STUDIO_ASSET,
  STATIONERY_CATEGORIES,
  STORE_INFO,
  type CategoryId,
  type OnlineServiceItem,
} from './data/catalog';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Stationery', href: '#stationery' },
  { label: 'Brands', href: '#brands' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

interface ShowcaseImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  priority?: boolean;
}

function ShowcaseImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  priority = false,
}: ShowcaseImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#f1efea] px-4 text-center text-[#69707d] ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 text-[#1e3a5f]/60" aria-hidden="true" />
        <span className="font-display text-sm text-[#161a20]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function ServiceIcon({ type }: { type: OnlineServiceItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-[#1e3a5f]';
  switch (type) {
    case 'caste':
      return <FileBadge2 className={iconClass} aria-hidden="true" />;
    case 'domicile':
      return <Home className={iconClass} aria-hidden="true" />;
    case 'income':
      return <IndianRupee className={iconClass} aria-hidden="true" />;
    case 'marriage':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case 'ration':
      return <CreditCard className={iconClass} aria-hidden="true" />;
    case 'other':
      return <Globe className={iconClass} aria-hidden="true" />;
  }
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | CategoryId>('all');
  const [selectedBrandName, setSelectedBrandName] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const currentYear = new Date().getFullYear();

  const visibleCategories =
    activeFilter === 'all'
      ? STATIONERY_CATEGORIES
      : STATIONERY_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const visibleItems =
    activeFilter === 'all'
      ? ALL_STATIONERY_ITEMS
      : ALL_STATIONERY_ITEMS.filter((item) => item.categoryId === activeFilter);

  const activeCategoryMeta =
    activeFilter === 'all'
      ? null
      : STATIONERY_CATEGORIES.find((cat) => cat.id === activeFilter) ?? null;

  const selectedBrand = FEATURED_BRANDS.find((b) => b.name === selectedBrandName) ?? null;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCategoryCardClick = (categoryId: CategoryId) => {
    setActiveFilter((prev) => (prev === categoryId ? 'all' : categoryId));
  };

  const handleBrandJump = (categoryId: CategoryId) => {
    setActiveFilter(categoryId);
    const section = document.getElementById('stationery');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const markAddressCopied = () => {
    setCopiedAddress(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedAddress(false);
      copyTimerRef.current = null;
    }, 2400);
  };

  const handleCopyAddress = async () => {
    const fullAddress = `${STORE_INFO.name}, ${STORE_INFO.addressLine}`;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(fullAddress);
        markAddressCopied();
        return;
      }
    } catch {
      // Fall through to legacy textarea copy below
    }

    const textarea = document.createElement('textarea');
    textarea.value = fullAddress;
    textarea.setAttribute('readonly', '');
    textarea.className = 'sr-only';
    try {
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      if (copied) {
        markAddressCopied();
      }
    } catch {
      // Clipboard access unavailable in restricted browser context
    } finally {
      if (textarea.parentNode) {
        textarea.parentNode.removeChild(textarea);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-[#161a20]">
      {/* Sticky Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-[#e5e1d8] bg-[#f8f7f4]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 md:h-[72px]">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#home"
            className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tracking-[0.06em] text-[#161a20] transition-colors duration-150 hover:text-[#1e3a5f] sm:text-xl"
          >
            NEELAM STUDIO
          </a>

          {/* Zone 2: Clean Single-line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#4b525e] md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors duration-150 hover:border-[#1e3a5f] hover:text-[#161a20]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1e3a5f] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#152c4a] md:inline-flex"
            >
              <span>Visit Store</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#e5e1d8] bg-white text-[#161a20] transition-colors duration-150 hover:border-[#1e3a5f]/40 md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-[#e5e1d8] bg-white px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#161a20] transition-colors duration-150 hover:bg-[#f1efea] hover:text-[#1e3a5f]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#1e3a5f] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#152c4a]"
              >
                <span>Open Store Directions</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="scroll-mt-20 border-b border-[#e5e1d8] bg-[#f8f7f4] py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#a97724]">
                Stationery · School &amp; Office Supplies · Online Form Assistance
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.5rem,4.8vw,4.25rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#161a20]">
                Everyday needs.{' '}
                <span className="block italic text-[#1e3a5f]">Thoughtfully served.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4b525e] sm:text-lg">
                Your nearby destination in Madanpur, Kharsia for stationery, school and office
                essentials, passport-size photos, and assistance with selected online application
                services.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#stationery"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#152c4a]"
                >
                  <span>Explore Stationery</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#services"
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-lg border border-[#d6d1c6] bg-white px-6 py-3 text-sm font-medium text-[#161a20] transition-colors duration-150 hover:border-[#1e3a5f]/50 hover:text-[#1e3a5f]"
                >
                  View Online Services
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#69707d] sm:text-sm">
                <span>10:00 AM – 6:00 PM (Office Days)</span>
                <span aria-hidden="true">·</span>
                <span>Offline stationery sales</span>
                <span aria-hidden="true">·</span>
                <span>Madanpur, Kharsia</span>
              </div>
            </div>

            {/* Hero Editorial Photograph Column */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#e5e1d8] bg-white shadow-[0_12px_36px_rgba(22,26,32,0.08)] sm:min-h-[380px] lg:min-h-[440px]">
                <ShowcaseImage
                  src={HERO_ASSET.image}
                  alt={HERO_ASSET.alt}
                  fallbackTitle="Neelam Studio Stationery Showcase"
                  priority
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-xs font-medium tracking-wide text-[#f0d9a7]">
                    {HERO_ASSET.captionLocation}
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium text-white sm:text-3xl">
                    {HERO_ASSET.captionHeadline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stationery Showcase & Complete 20-Item Listing Section */}
        <section
          id="stationery"
          className="scroll-mt-20 border-b border-[#e5e1d8] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium text-[#a97724]">Our stationery range</p>
                <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.015em] text-[#161a20] sm:text-4xl">
                  For school, work &amp; creativity.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4b525e]">
                Visit the store to browse stationery and ask about available items. This website is
                a product showcase only; sales are handled offline.
              </p>
            </div>

            {/* Interactive Category Filter Control */}
            <div
              role="tablist"
              aria-label="Filter stationery categories"
              className="mt-8 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-[#e5e1d8] bg-[#f8f7f4] p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'all'}
                onClick={() => setActiveFilter('all')}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                  activeFilter === 'all'
                    ? 'bg-[#1e3a5f] text-white'
                    : 'text-[#4b525e] hover:text-[#161a20]'
                }`}
              >
                All Items ({ALL_STATIONERY_ITEMS.length})
              </button>
              {STATIONERY_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                    activeFilter === category.id
                      ? 'bg-[#1e3a5f] text-white'
                      : 'text-[#4b525e] hover:text-[#161a20]'
                  }`}
                >
                  {category.shortLabel}
                </button>
              ))}
            </div>

            {/* Category Photo Showcase Grid */}
            <div
              className={`mt-7 grid gap-6 ${
                visibleCategories.length === 1
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {visibleCategories.map((category) => {
                const isSelected = activeFilter === category.id;
                return (
                  <article
                    key={category.id}
                    className={`group flex flex-col overflow-hidden rounded-xl border bg-[#f8f7f4] transition-all duration-200 hover:-translate-y-0.5 ${
                      isSelected
                        ? 'border-[#1e3a5f] shadow-[0_8px_24px_rgba(30,58,95,0.10)]'
                        : 'border-[#e5e1d8] hover:border-[#1e3a5f]/40 hover:shadow-[0_8px_24px_rgba(22,26,32,0.06)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleCategoryCardClick(category.id)}
                      aria-pressed={isSelected}
                      className="flex h-full flex-col text-left"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#ece8e0]">
                        <ShowcaseImage
                          src={category.image}
                          alt={category.imageAlt}
                          fallbackTitle={category.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-xs text-[#69707d] tabular-nums">
                          In-store · {category.items.length} listed items
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-medium text-[#161a20]">
                          {category.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4b525e]">
                          {category.summary}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1e3a5f]">
                          <span>{isSelected ? 'Show all categories' : 'Filter items below'}</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Complete Stationery Items Listing */}
            <div className="mt-10 rounded-2xl border border-[#e5e1d8] bg-[#f8f7f4] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#e5e1d8] pb-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium text-[#a97724]">
                    In-store stationery directory · Offline sales only
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#161a20]">
                    {activeCategoryMeta
                      ? `${activeCategoryMeta.title} — Listed Items`
                      : 'Complete Stationery Items List'}
                  </h3>
                </div>
                <p className="text-xs text-[#69707d] tabular-nums sm:text-sm">
                  Showing {visibleItems.length} of {ALL_STATIONERY_ITEMS.length} everyday items
                </p>
              </div>

              <ol className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
                {visibleItems.map((item, idx) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#e5e1d8] bg-white px-4 py-3 transition-colors duration-150 hover:border-[#1e3a5f]/35"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold text-[#a97724] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-sm font-medium text-[#161a20]">{item.name}</span>
                    </div>
                    <span className="shrink-0 text-xs text-[#69707d]">{item.categoryLabel}</span>
                  </li>
                ))}
              </ol>

              {activeCategoryMeta && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e1d8] pt-5 text-xs text-[#4b525e]">
                  <span>
                    Popular names in {activeCategoryMeta.title}:{' '}
                    <strong className="font-semibold text-[#161a20]">
                      {activeCategoryMeta.brands.join(' · ')}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveFilter('all')}
                    className="font-semibold text-[#1e3a5f] underline-offset-4 hover:underline"
                  >
                    View all 20 items
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Brands at a Glance Section */}
        <section id="brands" className="scroll-mt-20 border-b border-[#e5e1d8] bg-[#f1efea] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium text-[#a97724]">Popular stationery names</p>
                <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.015em] text-[#161a20] sm:text-4xl">
                  Brands at a glance.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4b525e]">
                Brand names are shown for browsing reference. Specific products and availability can
                be checked in-store.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
              {FEATURED_BRANDS.map((brand) => {
                const isSelected = selectedBrandName === brand.name;
                return (
                  <button
                    key={brand.name}
                    type="button"
                    onClick={() =>
                      setSelectedBrandName((prev) => (prev === brand.name ? null : brand.name))
                    }
                    aria-pressed={isSelected}
                    className={`flex min-h-[84px] items-center justify-center rounded-xl border px-4 py-5 font-display text-xl font-semibold transition-all duration-150 hover:-translate-y-0.5 ${
                      isSelected
                        ? 'border-[#1e3a5f] bg-[#1e3a5f] text-white'
                        : 'border-[#e0dbd1] bg-white text-[#161a20] hover:border-[#1e3a5f]/50 hover:text-[#1e3a5f]'
                    }`}
                  >
                    {brand.name}
                  </button>
                );
              })}
            </div>

            {selectedBrand && (
              <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-[#e0dbd1] bg-white px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold text-[#161a20]">{selectedBrand.name}</p>
                  <p className="mt-0.5 text-sm text-[#4b525e]">{selectedBrand.focus}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedBrand.categoryIds.map((catId) => {
                    const cat = STATIONERY_CATEGORIES.find((c) => c.id === catId);
                    if (!cat) return null;
                    return (
                      <button
                        key={catId}
                        type="button"
                        onClick={() => handleBrandJump(catId)}
                        className="min-h-[40px] shrink-0 whitespace-nowrap rounded-lg border border-[#d6d1c6] bg-[#f8f7f4] px-3.5 py-2 text-xs font-semibold text-[#1e3a5f] transition-colors duration-150 hover:border-[#1e3a5f] hover:bg-white"
                      >
                        Browse {cat.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Online Application Assistance Section */}
        <section id="services" className="scroll-mt-20 border-b border-[#e5e1d8] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium text-[#a97724]">Digital help desk</p>
                <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.015em] text-[#161a20] sm:text-4xl">
                  Online application assistance.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4b525e]">
                We can help with form filling and online application processes for selected public
                services. Visit the studio to discuss your requirement.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ONLINE_SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col rounded-xl border border-[#e5e1d8] bg-[#f8f7f4] p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1e3a5f]/35 hover:bg-white hover:shadow-[0_8px_24px_rgba(22,26,32,0.05)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#e5e1d8] bg-white">
                    <ServiceIcon type={service.icon} />
                  </div>

                  <h3
                    lang="hi"
                    className="mt-5 text-xl font-semibold leading-snug text-[#161a20]"
                  >
                    {service.hindiTitle}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#a97724]">
                    {service.englishSubtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4b525e]">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Transparency & Legal Disclaimer Notice */}
            <div
              lang="hi"
              className="mt-7 rounded-xl border border-[#e5e1d8] bg-[#f8f7f4] p-5 text-sm leading-relaxed text-[#4b525e]"
            >
              <strong className="font-semibold text-[#161a20]">महत्वपूर्ण सूचना:</strong> Neelam
              Studio एक निजी दुकान/सहायता केंद्र है, सरकारी कार्यालय या सरकारी वेबसाइट नहीं। हम
              आवेदन भरने में सहायता करते हैं; प्रमाण पत्र या योजना की स्वीकृति संबंधित सरकारी विभाग
              के निर्णय पर निर्भर करती है। दस्तावेज़, पात्रता और प्रक्रिया बदल सकती है—आवेदन से पहले
              आधिकारिक विभाग से पुष्टि करें।
            </div>
          </div>
        </section>

        {/* Passport Photos & How It Works Section */}
        <section className="border-b border-[#e5e1d8] bg-[#f8f7f4] py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6 px-5 sm:px-6 lg:grid-cols-2">
            {/* Passport Photo Studio Panel */}
            <article className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e1d8] bg-white shadow-[0_6px_24px_rgba(22,26,32,0.04)]">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#ece8e0]">
                <ShowcaseImage
                  src={PASSPORT_STUDIO_ASSET.image}
                  alt={PASSPORT_STUDIO_ASSET.alt}
                  fallbackTitle="Passport-Size Photo Studio"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-[#a97724]">
                    <Camera className="h-4 w-4" aria-hidden="true" />
                    <span>Studio service</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-medium text-[#161a20] sm:text-3xl">
                    Passport-size photographs.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4b525e] sm:text-base">
                    Passport-size photo service is available at Neelam Studio. Visit or enquire in
                    person for print formats, document photo sizes, and current availability.
                  </p>
                </div>
                <div className="mt-6 border-t border-[#ece8e0] pt-4 text-xs text-[#69707d]">
                  In-studio capture · Standard &amp; document print sizes · Available locally in
                  Madanpur
                </div>
              </div>
            </article>

            {/* How It Works Panel */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#e5e1d8] bg-white p-6 shadow-[0_6px_24px_rgba(22,26,32,0.04)] sm:p-8">
              <div>
                <p className="text-sm font-medium text-[#a97724]">How it works</p>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#161a20] sm:text-3xl">
                  Simple. Local. In person.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4b525e]">
                  Clear, straightforward in-store support without online complexity.
                </p>

                <ol className="mt-7 divide-y divide-[#ece8e0]">
                  {HOW_IT_WORKS_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                      <span className="font-display text-lg font-medium text-[#1e3a5f] tabular-nums">
                        {item.step}.
                      </span>
                      <span className="text-sm leading-relaxed text-[#161a20] sm:text-base">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 border-t border-[#ece8e0] pt-5">
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1e3a5f] transition-colors duration-150 hover:text-[#152c4a]"
                >
                  <span>Check contact &amp; GPS directions</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* Contact & Location Section */}
        <section id="contact" className="scroll-mt-20 bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-5 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#a97724]">Find us in Madanpur</p>
              <h2 className="mt-2 font-display text-3xl font-medium leading-tight tracking-[-0.015em] text-[#161a20] sm:text-4xl">
                Come by. <span className="block italic text-[#1e3a5f]">We&rsquo;re nearby.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4b525e] sm:text-base">
                For stationery purchases, passport-size photographs, and online service assistance,
                visit Neelam Studio or reach out directly by phone or email.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e5e1d8] bg-[#f8f7f4] p-6 sm:p-8 lg:col-span-7">
              <div className="divide-y divide-[#e5e1d8]">
                <div className="flex items-start gap-4 pb-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1e3a5f]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#161a20]">{STORE_INFO.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4b525e]">
                      {STORE_INFO.addressLine}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1e3a5f]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#161a20]">Store timings</h3>
                    <p className="mt-1 text-sm font-medium text-[#161a20]">
                      {STORE_INFO.timings}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1e3a5f]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#161a20]">Phone</h3>
                    <a
                      href={STORE_INFO.phoneHref}
                      className="mt-1 inline-block text-sm font-medium text-[#1e3a5f] tabular-nums underline-offset-4 hover:underline"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1e3a5f]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#161a20]">Email</h3>
                    <a
                      href={STORE_INFO.emailHref}
                      className="mt-1 inline-block break-all text-sm font-medium text-[#1e3a5f] underline-offset-4 hover:underline"
                    >
                      {STORE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4">
                  <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#1e3a5f]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#161a20]">What we offer</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4b525e]">
                      {STORE_INFO.offerings}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1e3a5f] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#152c4a]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#d6d1c6] bg-white px-5 py-2.5 text-sm font-medium text-[#161a20] transition-colors duration-150 hover:border-[#1e3a5f]/50 hover:text-[#1e3a5f]"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-4 w-4 text-[#1e3a5f]" aria-hidden="true" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e5e1d8] bg-[#f8f7f4] py-7 text-xs text-[#69707d] sm:text-sm">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 sm:flex-row sm:items-center sm:px-6">
          <span>© {currentYear} Neelam Studio. All rights reserved.</span>
          <span>Madanpur · Kharsia · District Raigarh · Chhattisgarh</span>
        </div>
      </footer>
    </div>
  );
}
