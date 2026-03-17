export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Decorative circles */}
      <div className="hero-decoration hero-decoration-1" aria-hidden="true" />
      <div className="hero-decoration hero-decoration-2" aria-hidden="true" />

      <div className="hero-content">
        <p className="hero-label">Fashion · Craftsmanship · Elegance</p>
        <h1 className="hero-title heading-font">AIKA</h1>
        <p className="hero-subtitle">
          Where timeless elegance meets contemporary design. Discover curated
          collections crafted with passion, precision, and purpose.
        </p>
        <a href="#collections" className="hero-cta">
          Explore Collection
        </a>
      </div>

      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="line" />
      </div>
    </section>
  );
}
