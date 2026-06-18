import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductGrid from '../../components/product/ProductGrid/ProductGrid';
import { useProducts } from '../../hooks/useProducts/useProducts';
import { FiTruck, FiShield, FiRefreshCw, FiHeadphones, FiArrowRight, FiZap } from 'react-icons/fi';

const Home = () => {
  const { featured, fetchFeatured, fetchCategories, loading } = useProducts();
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    fetchFeatured();
    fetchCategories();
  }, []);

  const categories = [
    { name: 'Smartphones', icon: '📱', count: '240+', color: 'from-violet-500 to-indigo-600' },
    { name: 'Laptops', icon: '💻', count: '180+', color: 'from-blue-500 to-cyan-600' },
    { name: 'Headphones', icon: '🎧', count: '95+', color: 'from-rose-500 to-pink-600' },
    { name: 'Cameras', icon: '📷', count: '120+', color: 'from-amber-500 to-orange-600' },
    { name: 'Televisions', icon: '📺', count: '75+', color: 'from-teal-500 to-emerald-600' },
    { name: 'Gaming', icon: '🎮', count: '200+', color: 'from-purple-600 to-fuchsia-600' },
  ];

  const stats = [
    { value: '50K+', label: 'Products' },
    { value: '2M+', label: 'Customers' },
    { value: '4.9', label: 'Avg Rating' },
    { value: '99%', label: 'Satisfaction' },
  ];

  const features = [
    { icon: <FiTruck size={20} />, title: 'Free Shipping', desc: 'On all orders over $100', accent: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400' },
    { icon: <FiShield size={20} />, title: 'Secure Checkout', desc: '256-bit SSL encryption', accent: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' },
    { icon: <FiRefreshCw size={20} />, title: '30-Day Returns', desc: 'No questions asked', accent: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400' },
    { icon: <FiHeadphones size={20} />, title: '24/7 Support', desc: 'Always here to help', accent: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400' },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950">

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0A0A0F]">
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Glow orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-16">

            {/* Left copy */}
            <div className="flex-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs font-medium text-violet-300 mb-8 tracking-wide uppercase">
                <FiZap size={12} /> New arrivals every week
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
                Next-gen gear,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
                  right here.
                </span>
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed mb-10 max-w-lg">
                Premium electronics curated for people who care about quality. From flagship smartphones to pro-grade cameras — all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-900/40"
                >
                  Shop Now <FiArrowRight size={16} />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/8 hover:bg-white/12 border border-white/10 text-white font-semibold rounded-xl transition-all duration-200"
                >
                  Browse Categories
                </Link>
              </div>
            </div>

            {/* Right stats */}
            <div className="grid grid-cols-2 gap-4 w-full lg:w-auto lg:shrink-0">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/5 border border-white/8 rounded-2xl p-6 text-center backdrop-blur-sm"
                >
                  <p className="text-3xl font-bold text-white mb-1">{s.value}</p>
                  <p className="text-sm text-gray-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-500 dark:text-violet-400 mb-2">Browse</p>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Shop by Category</h2>
          </div>
          <Link to="/categories" className="hidden md:inline-flex items-center gap-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            All categories <FiArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              onMouseEnter={() => setActiveCategory(cat.name)}
              onMouseLeave={() => setActiveCategory(null)}
              className="group relative bg-white dark:bg-gray-900 rounded-2xl p-5 text-center border border-gray-100 dark:border-gray-800 hover:border-violet-200 dark:hover:border-violet-800 hover:shadow-xl hover:shadow-violet-100/50 dark:hover:shadow-violet-900/20 transition-all duration-300 overflow-hidden"
            >
              {/* Hover gradient fill */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300`} />
              <div className="relative">
                <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-1 group-hover:text-violet-700 dark:group-hover:text-violet-300">{cat.name}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">{cat.count} items</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-500 dark:text-violet-400 mb-2">Handpicked</p>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
          </div>
          <Link to="/products" className="inline-flex items-center gap-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        <ProductGrid products={featured} loading={loading} emptyMessage="No featured products available" />
      </section>

      {/* ── Flash Deals Banner ───────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0A0A0F] px-8 py-10 md:px-14 md:py-12">
          <div className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute right-0 top-0 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl" />
          <div className="absolute left-20 bottom-0 w-56 h-56 bg-orange-600/10 rounded-full blur-2xl" />

          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1 text-xs font-semibold text-amber-400 mb-4 uppercase tracking-widest">
                ⚡ Flash Deals — Limited Time
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Up to 50% off</h2>
              <p className="text-gray-400 max-w-sm">Selected electronics at unbeatable prices. Stock is limited — grab yours before it's gone.</p>
            </div>
            <Link
              to="/products?sort=price_low"
              className="shrink-0 inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl transition-all duration-200 shadow-lg shadow-amber-900/30"
            >
              Shop Deals <FiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trust Features ───────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="group flex items-start gap-4 bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-lg transition-all duration-200"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${f.accent}`}>
                {f.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-0.5">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;