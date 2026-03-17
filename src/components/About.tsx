import Image from 'next/image';

export default function About() {
  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="about-grid">
          <div>
            <p className="about-label">Our Story</p>
            <h2 className="about-title heading-font">
              Crafted with Intention, Worn with Confidence
            </h2>
            <p className="about-text">
              Aika was born from a love of timeless design and meaningful
              craftsmanship. Every piece in our collection is thoughtfully
              designed to celebrate individuality while honoring traditional
              artistry.
            </p>
            <p className="about-text">
              We believe fashion should feel effortless yet intentional —
              garments and accessories that move with you, telling your
              unique story with every stitch, fold, and finish.
            </p>
            <p className="about-text">
              From ethically sourced materials to meticulous hand-finishing,
              Aika stands for quality that endures beyond seasons.
            </p>
          </div>
          <div className="about-image-wrap">
            <Image
              src="/about-brand.jpg"
              alt="Aika brand craftsmanship and design process"
              fill
              sizes="(max-width: 768px) 400px, 50vw"
              style={{ objectFit: 'cover' }}
            />
            <div className="about-accent-border" />
          </div>
        </div>
      </div>
    </section>
  );
}
