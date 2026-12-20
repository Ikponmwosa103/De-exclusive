"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Link from "next/link";

const HERO_SLIDES = [
  {
    bg: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1400&q=70",
    tag: "Autumn / Winter 2025",
    title: <>The Art of<br /><em>Exclusive</em> Style</>,
    desc: "Discover our latest collection of meticulously crafted luxury pieces.",
  },
  {
    bg: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1400&q=70",
    tag: "Street Luxury",
    title: <>Modern<br /><em>Urban</em> Fashion</>,
    desc: "Bold styles designed for confident everyday expression.",
  },
  {
    bg: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=70&auto=format&fit=crop",
    tag: "Premium Collection",
    title: <>Timeless<br /><em>Elegance</em></>,
    desc: "Crafted with precision for those who value quality.",
  },
  {
    bg: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&q=70&auto=format&fit=crop",
    tag: "Luxury Wear",
    title: <>Refined<br /><em>Minimalism</em></>,
    desc: "Clean designs that speak without noise.",
  },
  {
    bg: "https://images.unsplash.com/photo-1538329972958-465d6d2144ed?w=1400&q=70&auto=format&fit=crop",
    tag: "Fashion Week",
    title: <>Runway<br /><em>Ready</em> Looks</>,
    desc: "Inspired by global fashion trends and runway designs.",
  },
  {
    bg: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1400&q=70&auto=format&fit=crop",
    tag: "New Season",
    title: <>Elevated<br /><em>Essentials</em></>,
    desc: "The foundation of a sophisticated wardrobe.",
  },
  {
    bg: "https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?w=1400&q=70&auto=format&fit=crop",
    tag: "Luxury Accessories",
    title: <>Details<br /><em>Matter</em></>,
    desc: "Elevate your style with refined accessories.",
  },
];

const TESTIMONIALS = [
  {
    quote: "DE Exclusive has completely transformed my wardrobe. Every piece feels like it was made just for me — the quality is simply unmatched. It's not fashion, it's art you wear.",
    author: "Amara Okafor",
    role: "Fashion Director, Vogue Africa",
  },
  {
    quote: "The attention to detail is extraordinary. From the stitching to the fabric selection, everything speaks of pure luxury and intentional design.",
    author: "Chidi Okonkwo",
    role: "Creative Director",
  },
  {
    quote: "I've never received so many compliments on my outfits. DE Exclusive pieces are conversation starters — refined, bold, and unforgettable.",
    author: "Zara Mensah",
    role: "Style Influencer",
  },
];

type Product = {
  img: string;
  brand: string;
  name: string;
  price: string;
  badge?: string;
  original?: string;
};

const PRODUCTS: Product[] = [
  {
    img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=70",
    brand: "DE Exclusive",
    name: "Silk Evening Dress",
    price: "₦4,500",
    badge: "New",
  },
  {
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=70",
    brand: "DE Exclusive",
    name: "Cashmere Overcoat",
    price: "₦6,200",
    original: "₦7,500",
    badge: "Sale",
  },
  {
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=70",
    brand: "DE Exclusive",
    name: "Tailored Wool Suit",
    price: "₦8,900",
  },
  {
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=70",
    brand: "DE Exclusive",
    name: "Leather Crossbody Bag",
    price: "₦2,450",
    badge: "Limited",
  },
  {
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=70",
    brand: "DE Exclusive",
    name: "Minimalist Leather Sneakers",
    price: "₦890",
  },
  {
    img: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=500&q=70",
    brand: "DE Exclusive",
    name: "Structured Tote",
    price: "₦1,850",
    badge: "Limited",
  },
  {
    img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500&q=70",
    brand: "DE Exclusive",
    name: "Double-Breasted Blazer",
    price: "₦1,750",
  },
  {
    img: "https://images.unsplash.com/photo-1659708701940-e60893ef03d0?w=500&auto=format&fit=crop&q=60",
    brand: "DE Exclusive",
    name: "Loungewear Set",
    price: "₦3,200",
    original: "₦3,800",
  },
];

const JOGGERS = [
  {
    img: "/Img/De Exclusive Joggers_ Elevated Everyday Style.png",
    brand: "DE Exclusive",
    name: "Elevated Everyday Joggers",
    price: "₦2,450",
    badge: "New",
  },
  {
    img: "/Img/De Exclusive White Joggers Poster-3.png",
    brand: "DE Exclusive",
    name: "Classic White Joggers",
    price: "₦2,890",
  },
  {
    img: "/Img/Elevated Comfort_ De Exclusive Joggers-2.png",
    brand: "DE Exclusive",
    name: "Elevated Comfort Joggers",
    price: "₦3,150",
    badge: "Bestseller",
  },
  {
    img: "/Img/Elevated Comfort_ White Joggers Collection-1.png",
    brand: "DE Exclusive",
    name: "White Joggers Collection",
    price: "₦1,990",
  },
  {
    img: "/Img/Luxury Black Joggers Poster-1.png",
    brand: "DE Exclusive",
    name: "Luxury Black Joggers",
    price: "₦2,750",
  },
  {
    img: "/Img/Premium Gold-Accented White Joggers Ad-4.png",
    brand: "DE Exclusive",
    name: "Gold-Accented White Joggers",
    price: "₦2,950",
    badge: "Premium",
  },
  {
    img: "/Img/Trio of Luxury DE Joggers-5.png",
    brand: "DE Exclusive",
    name: "DE Luxury Joggers Collection",
    price: "₦3,250",
  },
];


// Animation variants – optimized for low-end devices (shorter, less GPU work)
const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const scaleIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
};

export default function HomePage() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTouchStartX = useRef<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const slideInterval = useRef<NodeJS.Timeout | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Preloader (shorter for low-end)
  useEffect(() => {
    const t = setTimeout(() => setPreloaderDone(true), 900);
    return () => clearTimeout(t);
  }, []);

  // Respect prefers-reduced-motion (low-end / accessibility)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  // Theme (disabled – site is light-mode only)
  // Kept for future re-enable. Base form is light mode.
  useEffect(() => {
    // Force light mode
    document.body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
    setIsDark(false);
  }, []);

  const toggleTheme = () => {
    // Theme toggle disabled – light mode only
    // setIsDark((prev) => {
    //   const next = !prev;
    //   if (next) {
    //     document.body.classList.add("dark-mode");
    //     localStorage.setItem("theme", "dark");
    //   } else {
    //     document.body.classList.remove("dark-mode");
    //     localStorage.setItem("theme", "light");
    //   }
    //   return next;
    // });
  };

  // Scroll effects
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowBackTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hero slider autoplay
  const goToSlide = useCallback((n: number) => {
    setCurrentSlide((n + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    slideInterval.current = setInterval(() => goToSlide(currentSlide + 1), 5500);
    return () => {
      if (slideInterval.current) clearInterval(slideInterval.current);
    };
  }, [currentSlide, goToSlide]);

  const pauseSlider = () => {
    if (slideInterval.current) clearInterval(slideInterval.current);
  };
  const resumeSlider = () => {
    slideInterval.current = setInterval(() => goToSlide(currentSlide + 1), 5500);
  };

  // Testimonial autoplay
  useEffect(() => {
    const t = setInterval(() => {
      setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  // Body overflow for menu
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const toggleWishlist = (idx: number) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll Progress */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX, transformOrigin: "0%" }}
      />

      {/* Preloader */}
      <AnimatePresence>
        {!preloaderDone && (
          <motion.div
            className="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          >
            <motion.div
              className="preloader-text"
              initial={{ opacity: 0, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, letterSpacing: "0.8em" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              DE EXCLUSIVE
            </motion.div>
            <motion.div
              className="preloader-line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className={`nav-wrapper ${scrolled ? "scrolled" : ""}`} id="navWrapper">
        <nav>
          <div
            className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="nav-left">
            <Link href="/">Home</Link>
            <a href="#women" className="collections-link">Collections</a>
            <a href="#women" className="collections-link">Men</a>
            <a href="#women" className="collections-link">Accessories</a>
            <a href="#joggers" className="collections-link">Joggers</a>
            <Link href="/editorial">Editorial</Link>
          </div>
          <div className="logo">
            <Link href="/" className="logo-main">
              DE EXCLUSIVE
            </Link>
            <div className="logo-sub">Collection</div>
          </div>
          <div className="nav-right">
            {/* Theme toggle button removed – light mode only.
            <button
              id="themeToggle"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            */}
            <a href="#" className="nav-icon" aria-label="Account">
              <i className="far fa-user"></i>
            </a>
            <a href="#" className="nav-icon cart-icon" aria-label="Cart">
              <i className="fas fa-shopping-bag"></i>
              <span className="cart-count">3</span>
            </a>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-menu-overlay open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="mobile-menu open"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onTouchStart={(event) => {
                menuTouchStartX.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                const startX = menuTouchStartX.current;
                const endX = event.changedTouches[0]?.clientX;
                menuTouchStartX.current = null;
                if (startX !== null && endX !== undefined && endX - startX > 70) {
                  setMenuOpen(false);
                }
              }}
            >
              <a href="#women" className="collections-link" onClick={() => setMenuOpen(false)}>
                Collections
              </a>
              <a href="#women" className="collections-link" onClick={() => setMenuOpen(false)}>
                Women
              </a>
              <a href="#women" className="collections-link" onClick={() => setMenuOpen(false)}>
                Men
              </a>
              <a href="#women" className="collections-link" onClick={() => setMenuOpen(false)}>
                Accessories
              </a>
              <a href="#joggers" className="collections-link" onClick={() => setMenuOpen(false)}>
                Joggers
              </a>
              <Link href="/editorial" onClick={() => setMenuOpen(false)}>
                Editorial
              </Link>
              <a href="#" onClick={() => setMenuOpen(false)}>
                About
              </a>
              <a href="#" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
              <div className="mobile-icons">
                <a href="#">
                  <i className="far fa-user"></i> Account
                </a>
                <a href="#" className="cart-icon">
                  <i className="fas fa-shopping-bag"></i> Cart
                  <span className="cart-count">3</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section
        className="hero"
        onMouseEnter={pauseSlider}
        onMouseLeave={resumeSlider}
      >
        <div className="hero-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="hero-slide active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            >
              <motion.div
                className="hero-slide-bg"
                style={{ backgroundImage: `url('${HERO_SLIDES[currentSlide].bg}')` }}
                initial={{ scale: 1.03 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8, ease: "linear" }}
              />
              <div className="hero-overlay" />
              <div className="hero-content">
                <motion.p
                  className="hero-tag"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  {HERO_SLIDES[currentSlide].tag}
                </motion.p>
                <motion.h1
                  className="hero-title"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.7 }}
                >
                  {HERO_SLIDES[currentSlide].title}
                </motion.h1>
                <motion.p
                  className="hero-desc"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  {HERO_SLIDES[currentSlide].desc}
                </motion.p>
                <motion.div
                  className="hero-buttons"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.6 }}
                >
                  <a href="#collections" className="btn-primary">
                    Shop Collection
                  </a>
                  <a href="#editorial" className="btn-secondary">
                    View Lookbook
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hero-indicators">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              className={`hero-indicator ${i === currentSlide ? "active" : ""}`}
              onClick={() => goToSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <a href="#collections" className="hero-scroll-hint" aria-label="Scroll down">
          <span></span>
        </a>
      </section>

      {/* Categories / Collections intro */}
      <section className="section categories-section" id="collections">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          <motion.p className="section-tag" variants={fadeInUp}>
            Explore
          </motion.p>
          <motion.h2 className="section-title" variants={fadeInUp}>
            Curated Collections
          </motion.h2>
          <motion.div className="section-line" variants={fadeInUp} />
        </motion.div>

        <motion.div
          className="categories-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
        >
          {[
            { title: "Women", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80", href: "#women" },
            { title: "Men", img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80", href: "#women" },
            { title: "Accessories", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80", href: "#women" },
          ].map((cat, i) => (
            <motion.a
              key={cat.title}
              href={cat.href}
              className="category-card"
              variants={scaleIn}
              whileHover={reduceMotion ? undefined : { y: -4, transition: { duration: 0.25 } }}
            >
              <div className="category-img" style={{ backgroundImage: `url('${cat.img}')` }} />
              <div className="category-overlay">
                <h3>{cat.title}</h3>
                <span>Shop Now →</span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </section>

      {/* Products */}
      <section className="section products-section" id="women">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          <motion.p className="section-tag" variants={fadeInUp}>
            New Arrivals
          </motion.p>
          <motion.h2 className="section-title" variants={fadeInUp}>
            Featured Pieces
          </motion.h2>
          <motion.div className="section-line" variants={fadeInUp} />
        </motion.div>

        <motion.div
          className="products-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
        >
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={idx}
              className="product-card"
              variants={fadeInUp}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <div className="product-image-wrapper">
                <img className="product-img" src={product.img} alt={product.name} loading="lazy" />
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <div className="product-actions">
                  <button
                    className="product-action-btn"
                    onClick={() => toggleWishlist(idx)}
                    aria-label="Wishlist"
                  >
                    <i
                      className={wishlist.has(idx) ? "fas fa-heart" : "far fa-heart"}
                      style={wishlist.has(idx) ? { color: "#e63946" } : undefined}
                    />
                  </button>
                  <button className="product-action-btn" aria-label="Add to bag">
                    <i className="fas fa-shopping-bag" />
                  </button>
                  <button className="product-action-btn" aria-label="Quick view">
                    <i className="far fa-eye" />
                  </button>
                </div>
              </div>
              <div className="product-info">
                <p className="product-brand">{product.brand}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">
                  {product.price}
                  {product.original && <span className="original">{product.original}</span>}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      
      {/* Joggers Section — static rendering keeps it visible even if scroll animations fail */}
      <section className="section products-section joggers-section" id="joggers">
        <div className="section-header">
          <p className="section-tag">Lounge &amp; Athleisure</p>
          <h2 className="section-title">Premium Joggers</h2>
          <div className="section-line" />
          <p className="joggers-description">
            Soft, refined joggers designed for all-day comfort without compromising style.
          </p>
        </div>

        <div className="products-grid joggers-grid">
          {JOGGERS.map((product, idx) => (
            <div className="product-card jogger-product-card" key={`jogger-${idx}`}>
              <div className="product-image-wrapper">
                <img
                  className="product-img"
                  src={product.img}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                />
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <div className="product-actions">
                  <button
                    className="product-action-btn"
                    onClick={() => toggleWishlist(100 + idx)}
                    aria-label={wishlist.has(100 + idx) ? "Remove from wishlist" : "Add to wishlist"}
                    type="button"
                  >
                    <i
                      className={wishlist.has(100 + idx) ? "fas fa-heart" : "far fa-heart"}
                      style={wishlist.has(100 + idx) ? { color: "#e63946" } : undefined}
                    />
                  </button>
                  <button className="product-action-btn" aria-label="Add to bag" type="button">
                    <i className="fas fa-shopping-bag" />
                  </button>
                  <button className="product-action-btn" aria-label="Quick view" type="button">
                    <i className="far fa-eye" />
                  </button>
                </div>
              </div>
              <div className="product-info">
                <p className="product-brand">{product.brand}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">
                  {product.price}
                  
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lookbook teaser */}
      <section className="section lookbook-section" id="editorial">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          <motion.p className="section-tag" variants={fadeInUp}>
            The Lookbook
          </motion.p>
          <motion.h2 className="section-title" variants={fadeInUp}>
            Editorial Stories
          </motion.h2>
          <motion.div className="section-line" variants={fadeInUp} />
        </motion.div>

        <div className="horizontal-scroll">
          {[
            { img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=700&q=80", title: "Winter Silhouettes", subtitle: "AW25" },
            { img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=80", title: "Urban Minimal", subtitle: "City Edit" },
            { img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=80", title: "Golden Hour", subtitle: "Evening" },
            { img: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=700&q=80", title: "Texture Study", subtitle: "Details" },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="lookbook-card"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <img src={item.img} alt={item.title} loading="lazy" />
              <div className="lookbook-caption">
                <span>{item.subtitle}</span>
                <div>{item.title}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Link href="/editorial" className="btn-gold">
            View Full Editorial
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.p className="section-tag" variants={fadeInUp}>
            Client Stories
          </motion.p>
          <motion.h2 className="section-title" variants={fadeInUp}>
            Words of Elegance
          </motion.h2>
          <motion.div className="section-line" variants={fadeInUp} />
        </motion.div>

        <div className="testimonials-container">
          <div className="quote-mark">"</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonialIndex}
              id="testimonialSlider"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="testimonial-quote">{TESTIMONIALS[testimonialIndex].quote}</p>
              <p className="testimonial-author">{TESTIMONIALS[testimonialIndex].author}</p>
              <p className="testimonial-role">{TESTIMONIALS[testimonialIndex].role}</p>
            </motion.div>
          </AnimatePresence>
          <div className="testimonial-dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`testimonial-dot ${i === testimonialIndex ? "active" : ""}`}
                onClick={() => setTestimonialIndex(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="instagram-section" id="accessories">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.p className="section-tag" variants={fadeInUp}>
            @deexclusivecollection
          </motion.p>
          <motion.h2 className="section-title" variants={fadeInUp}>
            Follow Our Journey
          </motion.h2>
          <motion.div className="section-line" variants={fadeInUp} />
        </motion.div>
        <motion.div
          className="instagram-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {[
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80",
            "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80",
            "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&q=80",
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80",
          ].map((src, i) => (
            <motion.div key={i} className="insta-item" variants={scaleIn} whileHover={{ scale: 1.03 }}>
              <img src={src} alt="Instagram" loading="lazy" />
              <div className="insta-overlay">
                <i className="fab fa-instagram"></i>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <motion.div
          className="newsletter-inner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-tag">Stay Exclusive</p>
          <h2 className="section-title">Join the Inner Circle</h2>
          <p className="newsletter-desc">
            Be the first to know about new collections, private sales, and exclusive events.
          </p>
          <form
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
            }}
          >
            <input type="email" placeholder="Enter your email" required />
            <button type="submit" className="btn-gold">
              Subscribe
            </button>
          </form>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <h3>DE EXCLUSIVE</h3>
            <p>
              Redefining luxury fashion experiences since 2020. Every piece in our collection is a
              testament to unparalleled craftsmanship and timeless design.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" aria-label="Pinterest">
                <i className="fab fa-pinterest-p"></i>
              </a>
              <a href="#" aria-label="TikTok">
                <i className="fab fa-tiktok"></i>
              </a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Shop</h4>
            <a href="#">New Arrivals</a>
            <a href="#">Women&apos;s</a>
            <a href="#">Men&apos;s</a>
            <a href="#">Accessories</a>
            <a href="#">Bags</a>
            <a href="#">Shoes</a>
            <a href="#">Sale</a>
          </div>
          <div className="footer-col">
            <h4>About</h4>
            <a href="#">Our Story</a>
            <a href="#">Craftsmanship</a>
            <a href="#">Sustainability</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">Contact Us</a>
            <a href="#">Shipping</a>
            <a href="#">Returns</a>
            <a href="#">Size Guide</a>
            <a href="#">FAQ</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href="#">Olusesi NO 5, Aluminum village Dopemu, Agege</a>
            <a href="#">+1 (800) 555-LUXE</a>
            <a href="#">123 Fashion Avenue</a>
            <a href="#">Edo state, Nigeria</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} DE Exclusive Collection. All rights reserved.</p>
        </div>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackTop && (
          <motion.a
            href="#"
            className="back-to-top visible"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            whileHover={{ y: -4 }}
            aria-label="Back to top"
          >
            <i className="fas fa-arrow-up"></i>
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
