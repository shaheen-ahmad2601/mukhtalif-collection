'use client';

import { useState, useEffect, useRef, useCallback } from "react";
import { PRODUCTS, CATEGORIES, TESTIMONIALS } from "@/data";
import { formatPrice, sortProducts, filterProducts } from "@/utils";
import { COLORS, ACCENT_COLORS, BADGE_COLORS } from "@/constants/colors";
import Stars from "@/components/ui/Stars";
import Badge from "@/components/ui/Badge";

export default function Home() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [priceRange, setPriceRange] = useState([0, 80000]);
  const [notification, setNotification] = useState(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [productTab, setProductTab] = useState("description");
  const [scrollTop, setScrollTop] = useState(false);
  const topRef = useRef(null);

  // Dark mode styles
  const dm = darkMode;
  const colors = dm ? COLORS.dark : COLORS.light;
  const bg = colors.bg;
  const surface = colors.surface;
  const surfaceAlt = colors.surfaceAlt;
  const text = colors.text;
  const textMuted = colors.textMuted;
  const border = colors.border;
  const gold = ACCENT_COLORS.gold;
  const rose = ACCENT_COLORS.rose;

  useEffect(() => {
    const interval = setInterval(() => setHeroSlide(s => (s + 1) % 3), 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showNotif = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const addToCart = (product, size = selectedSize || product.sizes[0], color = selectedColor || product.colors[0], qty = quantity) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id && i.size === size);
      if (existing) return prev.map(i => i.id === product.id && i.size === size ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, size, color, qty }];
    });
    showNotif(`${product.name} added to cart`);
  };

  const removeFromCart = (id, size) => setCart(prev => prev.filter(i => !(i.id === id && i.size === size)));

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const has = prev.find(i => i.id === product.id);
      showNotif(has ? "Removed from wishlist" : `${product.name} added to wishlist`);
      return has ? prev.filter(i => i.id !== product.id) : [...prev, product];
    });
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    setSelectedColor(product.colors[0]);
    setQuantity(1);
    setProductTab("description");
    setPage("product");
  };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const filteredProducts = filterProducts(PRODUCTS, {
    category: filterCategory,
    priceRange,
    searchQuery,
  });

  const sortedProducts = sortProducts(filteredProducts, sortBy);

  const nav = (p) => { setPage(p); setMobileMenuOpen(false); if (topRef.current) topRef.current.scrollIntoView(); };

  // ─── STYLES ────────────────────────────────────────────────────────────────
  const styles = {
    app: { minHeight: "100vh", background: bg, color: text, fontFamily: "'Cormorant Garamond', 'Times New Roman', Georgia, serif", transition: "background 0.3s, color 0.3s", position: "relative" },
    announcement: { background: "#1a1614", color: "#c9a96e", textAlign: "center", padding: "10px 20px", fontSize: 13, letterSpacing: "0.12em", fontFamily: "'Montserrat', sans-serif", fontWeight: 500 },
    navbar: { position: "sticky", top: 0, zIndex: 100, background: dm ? "rgba(14,14,14,0.96)" : "rgba(250,249,247,0.96)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${border}`, padding: "0 32px" },
    navInner: { maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", height: 72, gap: 24 },
    logo: { fontSize: 22, fontWeight: 700, letterSpacing: "0.04em", color: text, cursor: "pointer", whiteSpace: "nowrap" },
    logoAccent: { color: gold },
    navLinks: { display: "flex", gap: 32, flex: 1, justifyContent: "center" },
    navLink: { fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: textMuted, cursor: "pointer", fontFamily: "'Montserrat', sans-serif", fontWeight: 500, padding: "4px 0", borderBottom: "1px solid transparent", transition: "all 0.2s" },
    navActions: { display: "flex", alignItems: "center", gap: 16 },
    iconBtn: { background: "none", border: "none", cursor: "pointer", color: text, display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 20, transition: "background 0.2s", position: "relative" },
    searchInput: { background: dm ? "#2a2520" : "#f0ebe3", border: `1px solid ${border}`, color: text, borderRadius: 24, padding: "8px 20px", fontSize: 13, fontFamily: "'Montserrat', sans-serif", width: 220, outline: "none" },
    cartBadge: { position: "absolute", top: 4, right: 4, background: rose, color: "#fff", borderRadius: 10, width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 },
    section: { maxWidth: 1280, margin: "0 auto", padding: "80px 32px" },
    sectionTitle: { fontSize: 42, fontWeight: 700, letterSpacing: "0.02em", marginBottom: 8, lineHeight: 1.1 },
    sectionSubtitle: { fontSize: 16, color: textMuted, marginBottom: 48, fontFamily: "'Montserrat', sans-serif", fontWeight: 400, letterSpacing: "0.08em" },
    btn: { display: "inline-block", padding: "14px 36px", fontSize: 13, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s", border: "none", borderRadius: 0 },
    btnPrimary: { background: "#1a1614", color: "#f0ece4" },
    btnOutline: { background: "transparent", border: "1px solid #1a1614", color: "#1a1614" },
    btnGold: { background: gold, color: "#fff" },
    grid3: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 32 },
    grid4: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 },
    card: { background: surface, borderRadius: 2, overflow: "hidden", transition: "transform 0.3s, box-shadow 0.3s", cursor: "pointer" },
    tag: { display: "inline-block", padding: "4px 12px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'Montserrat', sans-serif", borderRadius: 20, background: dm ? "#2a2520" : "#f0ebe3", color: textMuted },
    divider: { height: 1, background: border, margin: "0" },
    pill: { padding: "8px 20px", border: `1px solid ${border}`, background: "transparent", fontSize: 13, cursor: "pointer", fontFamily: "'Montserrat', sans-serif", borderRadius: 0, transition: "all 0.2s", color: text },
    pillActive: { background: "#1a1614", color: "#f0ece4", borderColor: "#1a1614" },
  };

  // ─── HOME PAGE ──────────────────────────────────────────────────────────────
  if (page === "home") {
    return (
      <div style={styles.app} ref={topRef}>
        {/* Announcement */}
        <div style={styles.announcement}>
          🎁 Free Delivery on Orders Over ₨5000 | 30-Day Returns | Secure Payment
        </div>

        {/* Navbar */}
        <nav style={styles.navbar}>
          <div style={styles.navInner}>
            <div style={styles.logo} onClick={() => setPage("home")}>
              Mukhtalif <span style={styles.logoAccent}>Collection</span>
            </div>
            <div style={styles.navLinks}>
              <div style={styles.navLink} onClick={() => nav("shop")}>Shop</div>
              <div style={styles.navLink} onClick={() => nav("about")}>About</div>
              <div style={styles.navLink} onClick={() => nav("lookbook")}>Lookbook</div>
              <div style={styles.navLink} onClick={() => nav("contact")}>Contact</div>
            </div>
            <div style={styles.navActions}>
              <input style={styles.searchInput} placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <button style={styles.iconBtn} onClick={() => setDarkMode(!dm)}>
                {dm ? "☀️" : "🌙"}
              </button>
              <button style={{ ...styles.iconBtn, position: "relative" }} onClick={() => setCartOpen(!cartOpen)}>
                🛍️
                {cartCount > 0 && <div style={styles.cartBadge}>{cartCount}</div>}
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div style={{ background: `linear-gradient(135deg, ${gold}20, ${rose}20)`, padding: "80px 32px", textAlign: "center" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <h1 style={{ fontSize: 56, fontWeight: 700, marginBottom: 20, letterSpacing: "0.02em" }}>
              Luxury Meets Tradition
            </h1>
            <p style={{ fontSize: 18, color: textMuted, marginBottom: 40, maxWidth: 600, margin: "0 auto 40px" }}>
              Discover timeless fashion crafted with precision. Each piece tells a story of heritage, craftsmanship, and elegance.
            </p>
            <button style={{ ...styles.btn, ...styles.btnGold }} onClick={() => nav("shop")}>
              Shop Now
            </button>
          </div>
        </div>

        {/* Categories Section */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Explore Our Collections</h2>
          <p style={styles.sectionSubtitle}>Discover our curated selection of categories</p>
          <div style={styles.grid3}>
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                style={{
                  ...styles.card,
                  backgroundImage: `url(${cat.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: 280,
                  position: "relative",
                  overflow: "hidden",
                  cursor: "pointer",
                  transform: "scale(1)",
                  transition: "transform 0.3s",
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                onClick={() => { setFilterCategory(cat.id); nav("shop"); }}
              >
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 24, color: "#fff" }}>
                  <div style={{ fontSize: 24 }}>{cat.icon}</div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, marginTop: 12 }}>{cat.label}</h3>
                  <p style={{ fontSize: 13, marginTop: 8 }}>{cat.count} items</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Featured Pieces</h2>
          <p style={styles.sectionSubtitle}>Our most loved and bestselling items</p>
          <div style={styles.grid4}>
            {PRODUCTS.slice(0, 8).map((product) => {
              const isWishlisted = wishlist.find(i => i.id === product.id);
              return (
                <div key={product.id} style={styles.card}>
                  <div style={{ position: "relative", height: 280, background: surfaceAlt, overflow: "hidden" }}>
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    {product.badge && (
                      <div style={{ position: "absolute", top: 12, left: 12 }}>
                        <Badge label={product.badge} />
                      </div>
                    )}
                    <button
                      style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        background: surface,
                        border: "none",
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        cursor: "pointer",
                        fontSize: 18,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.2s",
                      }}
                      onClick={() => toggleWishlist(product)}
                    >
                      {isWishlisted ? "❤️" : "🤍"}
                    </button>
                  </div>
                  <div style={{ padding: 20 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{product.name}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <Stars rating={product.rating} size={12} />
                      <span style={{ fontSize: 12, color: textMuted }}>({product.reviews})</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                      <span style={{ fontSize: 18, fontWeight: 700 }}>{formatPrice(product.price)}</span>
                      {product.discount > 0 && (
                        <>
                          <span style={{ fontSize: 14, color: textMuted, textDecoration: "line-through" }}>
                            {formatPrice(product.originalPrice)}
                          </span>
                          <span style={{ fontSize: 12, color: rose, fontWeight: 600 }}>-{product.discount}%</span>
                        </>
                      )}
                    </div>
                    <button
                      style={{ ...styles.btn, ...styles.btnPrimary, width: "100%", textAlign: "center" }}
                      onClick={() => openProduct(product)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div style={{ background: surfaceAlt, padding: "80px 32px" }}>
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>What Our Customers Say</h2>
            <p style={styles.sectionSubtitle}>Join thousands of happy customers</p>
            <div style={styles.grid3}>
              {TESTIMONIALS.map((test, i) => (
                <div key={i} style={{ ...styles.card, padding: 32 }}>
                  <div style={{ display: "flex", marginBottom: 16 }}>
                    {[1, 2, 3, 4, 5].map(j => (
                      <span key={j} style={{ color: gold }}>★</span>
                    ))}
                  </div>
                  <p style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 20, fontStyle: "italic" }}>"{test.text}"</p>
                  <div style={{ borderTop: `1px solid ${border}`, paddingTop: 16 }}>
                    <div style={{ fontWeight: 600 }}>{test.name}</div>
                    <div style={{ fontSize: 13, color: textMuted }}>{test.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer style={{ background: "#1a1614", color: "#f0ece4", padding: "60px 32px 20px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40, marginBottom: 40 }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Mukhtalif</div>
                <p style={{ fontSize: 13, color: "#c9a96e", lineHeight: 1.8 }}>
                  Luxury fashion crafted with heritage, tradition, and contemporary elegance.
                </p>
              </div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 16 }}>Shop</div>
                <div style={{ fontSize: 13, lineHeight: 2, color: "#b9a97f" }}>
                  <div>New Arrivals</div>
                  <div>Best Sellers</div>
                  <div>Sale</div>
                  <div>Collections</div>
                </div>
              </div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 16 }}>Support</div>
                <div style={{ fontSize: 13, lineHeight: 2, color: "#b9a97f" }}>
                  <div>Contact Us</div>
                  <div>Returns</div>
                  <div>Shipping</div>
                  <div>FAQs</div>
                </div>
              </div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 16 }}>Follow</div>
                <div style={{ fontSize: 13, lineHeight: 2, color: "#b9a97f" }}>
                  <div>Instagram</div>
                  <div>Facebook</div>
                  <div>Pinterest</div>
                  <div>TikTok</div>
                </div>
              </div>
            </div>
            <div style={{ borderTop: "1px solid rgba(201,169,110,0.2)", paddingTop: 20, textAlign: "center", fontSize: 12, color: "#9a8a6a" }}>
              © 2024 Mukhtalif Collection. All rights reserved.
            </div>
          </div>
        </footer>

        {/* Cart Sidebar */}
        {cartOpen && (
          <div style={{
            position: "fixed",
            right: 0,
            top: 0,
            width: 400,
            height: "100vh",
            background: surface,
            boxShadow: "-2px 0 20px rgba(0,0,0,0.1)",
            zIndex: 200,
            display: "flex",
            flexDirection: "column",
            borderLeft: `1px solid ${border}`,
          }}>
            <div style={{ padding: 20, borderBottom: `1px solid ${border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>Shopping Cart</h3>
              <button style={{ ...styles.iconBtn }} onClick={() => setCartOpen(false)}>✕</button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
              {cart.length === 0 ? (
                <p style={{ color: textMuted, textAlign: "center", paddingTop: 40 }}>Your cart is empty</p>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} style={{ marginBottom: 20, paddingBottom: 20, borderBottom: `1px solid ${border}` }}>
                    <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                      <img src={item.images[0]} alt={item.name} style={{ width: 80, height: 80, objectFit: "cover" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, marginBottom: 4 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: textMuted, marginBottom: 4 }}>Size: {item.size}</div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{formatPrice(item.price)}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 12, color: textMuted }}>Qty: {item.qty}</div>
                      <button style={{ ...styles.btn, padding: "6px 12px", fontSize: 11 }} onClick={() => removeFromCart(item.id, item.size)}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div style={{ borderTop: `1px solid ${border}`, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, fontSize: 18, fontWeight: 700 }}>
                  <span>Total:</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <button style={{ ...styles.btn, ...styles.btnGold, width: "100%", textAlign: "center" }}>
                  Checkout
                </button>
              </div>
            )}
          </div>
        )}

        {/* Notification */}
        {notification && (
          <div style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            background: notification.type === "success" ? "#4caf50" : "#f44336",
            color: "#fff",
            padding: "16px 24px",
            borderRadius: 4,
            zIndex: 300,
            animation: "slideIn 0.3s ease-out",
          }}>
            {notification.msg}
          </div>
        )}

        {/* Scroll to top button */}
        {scrollTop && (
          <button
            style={{
              position: "fixed",
              bottom: 32,
              right: 32,
              width: 48,
              height: 48,
              background: gold,
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              cursor: "pointer",
              fontSize: 20,
              zIndex: 100,
            }}
            onClick={() => topRef.current?.scrollIntoView({ behavior: "smooth" })}
          >
            ↑
          </button>
        )}
      </div>
    );
  }

  // ─── SHOP PAGE ──────────────────────────────────────────────────────────────
  if (page === "shop") {
    return (
      <div style={styles.app} ref={topRef}>
        <div style={styles.announcement}>
          🎁 Free Delivery on Orders Over ₨5000 | 30-Day Returns | Secure Payment
        </div>

        <nav style={styles.navbar}>
          <div style={styles.navInner}>
            <div style={styles.logo} onClick={() => setPage("home")}>
              Mukhtalif <span style={styles.logoAccent}>Collection</span>
            </div>
            <div style={styles.navLinks}>
              <div style={styles.navLink} onClick={() => nav("shop")}>Shop</div>
              <div style={styles.navLink} onClick={() => nav("about")}>About</div>
              <div style={styles.navLink} onClick={() => nav("lookbook")}>Lookbook</div>
              <div style={styles.navLink} onClick={() => nav("contact")}>Contact</div>
            </div>
            <div style={styles.navActions}>
              <input style={styles.searchInput} placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <button style={styles.iconBtn} onClick={() => setDarkMode(!dm)}>
                {dm ? "☀️" : "🌙"}
              </button>
              <button style={{ ...styles.iconBtn, position: "relative" }} onClick={() => setCartOpen(!cartOpen)}>
                🛍️
                {cartCount > 0 && <div style={styles.cartBadge}>{cartCount}</div>}
              </button>
            </div>
          </div>
        </nav>

        <div style={styles.section}>
          <h1 style={styles.sectionTitle}>Shop All</h1>

          {/* Filters */}
          <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 40, marginBottom: 40 }}>
            {/* Sidebar */}
            <div>
              <div style={{ marginBottom: 32 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.1em" }}>Category</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <button
                    style={{
                      ...styles.pill,
                      ...(filterCategory === "all" ? styles.pillActive : {}),
                    }}
                    onClick={() => setFilterCategory("all")}
                  >
                    All
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      style={{
                        ...styles.pill,
                        ...(filterCategory === cat.id ? styles.pillActive : {}),
                      }}
                      onClick={() => setFilterCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.1em" }}>Price</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12 }}>Min: {formatPrice(priceRange[0])}</label>
                    <input
                      type="range"
                      min="0"
                      max="80000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      style={{ width: "100%" }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 12 }}>Max: {formatPrice(priceRange[1])}</label>
                    <input
                      type="range"
                      min="0"
                      max="80000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div>
              {/* Sort */}
              <div style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${border}`, paddingBottom: 16 }}>
                <span style={{ color: textMuted }}>{sortedProducts.length} products found</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{
                    background: surface,
                    border: `1px solid ${border}`,
                    color: text,
                    padding: "8px 12px",
                    borderRadius: 0,
                    cursor: "pointer",
                    fontFamily: "'Montserrat', sans-serif",
                  }}
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              {/* Products */}
              <div style={styles.grid4}>
                {sortedProducts.map((product) => {
                  const isWishlisted = wishlist.find(i => i.id === product.id);
                  return (
                    <div key={product.id} style={styles.card}>
                      <div style={{ position: "relative", height: 280, background: surfaceAlt, overflow: "hidden" }}>
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        {product.badge && (
                          <div style={{ position: "absolute", top: 12, left: 12 }}>
                            <Badge label={product.badge} />
                          </div>
                        )}
                        <button
                          style={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            background: surface,
                            border: "none",
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            cursor: "pointer",
                            fontSize: 18,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "all 0.2s",
                          }}
                          onClick={() => toggleWishlist(product)}
                        >
                          {isWishlisted ? "❤️" : "🤍"}
                        </button>
                      </div>
                      <div style={{ padding: 20 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{product.name}</h3>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                          <Stars rating={product.rating} size={12} />
                          <span style={{ fontSize: 12, color: textMuted }}>({product.reviews})</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                          <span style={{ fontSize: 18, fontWeight: 700 }}>{formatPrice(product.price)}</span>
                          {product.discount > 0 && (
                            <>
                              <span style={{ fontSize: 14, color: textMuted, textDecoration: "line-through" }}>
                                {formatPrice(product.originalPrice)}
                              </span>
                              <span style={{ fontSize: 12, color: rose, fontWeight: 600 }}>-{product.discount}%</span>
                            </>
                          )}
                        </div>
                        <button
                          style={{ ...styles.btn, ...styles.btnPrimary, width: "100%", textAlign: "center" }}
                          onClick={() => openProduct(product)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {cartOpen && (
          <div style={{
            position: "fixed",
            right: 0,
            top: 0,
            width: 400,
            height: "100vh",
            background: surface,
            boxShadow: "-2px 0 20px rgba(0,0,0,0.1)",
            zIndex: 200,
            display: "flex",
            flexDirection: "column",
            borderLeft: `1px solid ${border}`,
          }}>
            <div style={{ padding: 20, borderBottom: `1px solid ${border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>Shopping Cart</h3>
              <button style={{ ...styles.iconBtn }} onClick={() => setCartOpen(false)}>✕</button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
              {cart.length === 0 ? (
                <p style={{ color: textMuted, textAlign: "center", paddingTop: 40 }}>Your cart is empty</p>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} style={{ marginBottom: 20, paddingBottom: 20, borderBottom: `1px solid ${border}` }}>
                    <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                      <img src={item.images[0]} alt={item.name} style={{ width: 80, height: 80, objectFit: "cover" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, marginBottom: 4 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: textMuted, marginBottom: 4 }}>Size: {item.size}</div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{formatPrice(item.price)}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 12, color: textMuted }}>Qty: {item.qty}</div>
                      <button style={{ ...styles.btn, padding: "6px 12px", fontSize: 11 }} onClick={() => removeFromCart(item.id, item.size)}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div style={{ borderTop: `1px solid ${border}`, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, fontSize: 18, fontWeight: 700 }}>
                  <span>Total:</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <button style={{ ...styles.btn, ...styles.btnGold, width: "100%", textAlign: "center" }}>
                  Checkout
                </button>
              </div>
            )}
          </div>
        )}

        {notification && (
          <div style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            background: notification.type === "success" ? "#4caf50" : "#f44336",
            color: "#fff",
            padding: "16px 24px",
            borderRadius: 4,
            zIndex: 300,
          }}>
            {notification.msg}
          </div>
        )}
      </div>
    );
  }

  // ─── PRODUCT PAGE ──────────────────────────────────────────────────────────
  if (page === "product" && selectedProduct) {
    const isWishlisted = wishlist.find(i => i.id === selectedProduct.id);
    
    return (
      <div style={styles.app} ref={topRef}>
        <div style={styles.announcement}>
          🎁 Free Delivery on Orders Over ₨5000 | 30-Day Returns | Secure Payment
        </div>

        <nav style={styles.navbar}>
          <div style={styles.navInner}>
            <div style={styles.logo} onClick={() => setPage("home")}>
              Mukhtalif <span style={styles.logoAccent}>Collection</span>
            </div>
            <div style={styles.navLinks}>
              <div style={styles.navLink} onClick={() => nav("shop")}>Shop</div>
              <div style={styles.navLink}>About</div>
              <div style={styles.navLink}>Lookbook</div>
              <div style={styles.navLink}>Contact</div>
            </div>
            <div style={styles.navActions}>
              <button style={styles.iconBtn} onClick={() => setDarkMode(!dm)}>
                {dm ? "☀️" : "🌙"}
              </button>
              <button style={{ ...styles.iconBtn, position: "relative" }} onClick={() => setCartOpen(!cartOpen)}>
                🛍️
                {cartCount > 0 && <div style={styles.cartBadge}>{cartCount}</div>}
              </button>
            </div>
          </div>
        </nav>

        <div style={styles.section}>
          <button style={{ ...styles.btn, ...styles.btnOutline, marginBottom: 40 }} onClick={() => nav("shop")}>
            ← Back to Shop
          </button>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            {/* Images */}
            <div>
              <div style={{ height: 500, background: surfaceAlt, marginBottom: 16, borderRadius: 2, overflow: "hidden" }}>
                <img
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                {selectedProduct.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`View ${i + 1}`}
                    style={{ width: "100%", height: 100, objectFit: "cover", cursor: "pointer", borderRadius: 2 }}
                  />
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              {selectedProduct.badge && (
                <div style={{ marginBottom: 16 }}>
                  <Badge label={selectedProduct.badge} />
                </div>
              )}
              <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 16 }}>{selectedProduct.name}</h1>

              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                <Stars rating={selectedProduct.rating} size={18} />
                <span style={{ fontSize: 14, color: textMuted }}>({selectedProduct.reviews} reviews)</span>
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 24 }}>
                <span style={{ fontSize: 32, fontWeight: 700 }}>{formatPrice(selectedProduct.price)}</span>
                {selectedProduct.discount > 0 && (
                  <>
                    <span style={{ fontSize: 18, color: textMuted, textDecoration: "line-through" }}>
                      {formatPrice(selectedProduct.originalPrice)}
                    </span>
                    <span style={{ fontSize: 16, color: rose, fontWeight: 700 }}>Save {formatPrice(selectedProduct.originalPrice - selectedProduct.price)}</span>
                  </>
                )}
              </div>

              <div style={{ borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}`, padding: "20px 0", marginBottom: 24 }}>
                <p style={{ fontSize: 14, marginBottom: 8 }}><strong>Fabric:</strong> {selectedProduct.fabric}</p>
                <p style={{ fontSize: 14, marginBottom: 8 }}><strong>Sleeve:</strong> {selectedProduct.sleeve}</p>
                <p style={{ fontSize: 14, color: selectedProduct.stock ? "#4caf50" : "#f44336" }}>
                  <strong>{selectedProduct.stock ? "In Stock" : "Out of Stock"}</strong>
                </p>
              </div>

              {/* Color Selection */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Color
                </label>
                <div style={{ display: "flex", gap: 12 }}>
                  {selectedProduct.colors.map((color) => (
                    <button
                      key={color}
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        background: color === "gold" ? gold : color === "ivory" ? "#f5f1eb" : color === "black" ? "#1a1614" : color,
                        border: selectedColor === color ? `3px solid ${gold}` : `2px solid ${border}`,
                        cursor: "pointer",
                      }}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Size
                </label>
                <div style={{ display: "flex", gap: 12 }}>
                  {selectedProduct.sizes.map((size) => (
                    <button
                      key={size}
                      style={{
                        padding: "10px 16px",
                        border: selectedSize === size ? `2px solid ${gold}` : `1px solid ${border}`,
                        background: selectedSize === size ? gold : surface,
                        color: selectedSize === size ? "#fff" : text,
                        cursor: "pointer",
                        fontWeight: 600,
                        fontFamily: "'Montserrat', sans-serif",
                      }}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Quantity
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <button
                    style={{ ...styles.btn, padding: "8px 14px" }}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    −
                  </button>
                  <span style={{ fontSize: 18, fontWeight: 700, minWidth: 40, textAlign: "center" }}>{quantity}</span>
                  <button
                    style={{ ...styles.btn, padding: "8px 14px" }}
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
                <button
                  style={{ ...styles.btn, ...styles.btnGold, flex: 1 }}
                  onClick={() => { addToCart(selectedProduct); setQuantity(1); }}
                >
                  Add to Cart
                </button>
                <button
                  style={{
                    ...styles.btn,
                    width: 50,
                    border: `2px solid ${border}`,
                    background: isWishlisted ? rose : surface,
                    color: isWishlisted ? "#fff" : text,
                  }}
                  onClick={() => toggleWishlist(selectedProduct)}
                >
                  {isWishlisted ? "❤️" : "🤍"}
                </button>
              </div>

              {/* Tabs */}
              <div style={{ borderTop: `1px solid ${border}`, paddingTop: 24 }}>
                <div style={{ display: "flex", gap: 24, marginBottom: 24, borderBottom: `1px solid ${border}` }}>
                  <button
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                      color: productTab === "description" ? text : textMuted,
                      borderBottom: productTab === "description" ? `2px solid ${gold}` : "none",
                      paddingBottom: 8,
                    }}
                    onClick={() => setProductTab("description")}
                  >
                    Description
                  </button>
                  <button
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                      color: productTab === "details" ? text : textMuted,
                      borderBottom: productTab === "details" ? `2px solid ${gold}` : "none",
                      paddingBottom: 8,
                    }}
                    onClick={() => setProductTab("details")}
                  >
                    Details
                  </button>
                </div>

                {productTab === "description" && (
                  <div style={{ fontSize: 14, lineHeight: 1.8, color: textMuted }}>
                    {selectedProduct.description}
                  </div>
                )}

                {productTab === "details" && (
                  <div style={{ fontSize: 14, lineHeight: 1.8 }}>
                    <p><strong>Material:</strong> {selectedProduct.fabric}</p>
                    <p><strong>Sleeve Type:</strong> {selectedProduct.sleeve}</p>
                    <p><strong>Available Sizes:</strong> {selectedProduct.sizes.join(", ")}</p>
                    <p><strong>Available Colors:</strong> {selectedProduct.colors.join(", ")}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {cartOpen && (
          <div style={{
            position: "fixed",
            right: 0,
            top: 0,
            width: 400,
            height: "100vh",
            background: surface,
            boxShadow: "-2px 0 20px rgba(0,0,0,0.1)",
            zIndex: 200,
            display: "flex",
            flexDirection: "column",
            borderLeft: `1px solid ${border}`,
          }}>
            <div style={{ padding: 20, borderBottom: `1px solid ${border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>Shopping Cart</h3>
              <button style={{ ...styles.iconBtn }} onClick={() => setCartOpen(false)}>✕</button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
              {cart.length === 0 ? (
                <p style={{ color: textMuted, textAlign: "center", paddingTop: 40 }}>Your cart is empty</p>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} style={{ marginBottom: 20, paddingBottom: 20, borderBottom: `1px solid ${border}` }}>
                    <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                      <img src={item.images[0]} alt={item.name} style={{ width: 80, height: 80, objectFit: "cover" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, marginBottom: 4 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: textMuted, marginBottom: 4 }}>Size: {item.size}</div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{formatPrice(item.price)}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 12, color: textMuted }}>Qty: {item.qty}</div>
                      <button style={{ ...styles.btn, padding: "6px 12px", fontSize: 11 }} onClick={() => removeFromCart(item.id, item.size)}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div style={{ borderTop: `1px solid ${border}`, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, fontSize: 18, fontWeight: 700 }}>
                  <span>Total:</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <button style={{ ...styles.btn, ...styles.btnGold, width: "100%", textAlign: "center" }}>
                  Checkout
                </button>
              </div>
            )}
          </div>
        )}

        {notification && (
          <div style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            background: notification.type === "success" ? "#4caf50" : "#f44336",
            color: "#fff",
            padding: "16px 24px",
            borderRadius: 4,
            zIndex: 300,
          }}>
            {notification.msg}
          </div>
        )}

        {scrollTop && (
          <button
            style={{
              position: "fixed",
              bottom: 32,
              right: 32,
              width: 48,
              height: 48,
              background: gold,
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              cursor: "pointer",
              fontSize: 20,
              zIndex: 100,
            }}
            onClick={() => topRef.current?.scrollIntoView({ behavior: "smooth" })}
          >
            ↑
          </button>
        )}
      </div>
    );
  }

  return null;
}
