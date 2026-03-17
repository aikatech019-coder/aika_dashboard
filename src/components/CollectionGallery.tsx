'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import collections from '@/data/collections';

export default function CollectionGallery() {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(collections.map((c) => c.category)));
    return ['all', ...cats];
  }, []);

  const filtered = activeFilter === 'all'
    ? collections
    : collections.filter((c) => c.category === activeFilter);

  return (
    <section className="section-padding" id="collections">
      <div className="container">
        <div className="gallery-header">
          <h2 className="heading-font">Our Collections</h2>
          <p>Each piece tells a story of artistry and intention</p>
        </div>

        <div className="gallery-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery-filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              className="gallery-item"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 520px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
                loading="lazy"
              />
              <div className="gallery-overlay">
                <div className="gallery-overlay-text">
                  <h3 className="heading-font">{item.title}</h3>
                  <p>{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
