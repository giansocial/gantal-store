import React, { useState } from 'react';
import { categories, products } from './config/products';
import './App.css';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('camisas');

  const handleWhatsApp = (productName) => {
    const msg = productName
      ? `Hola! Me interesa el producto: ${productName}. ¿Podrían darme más información?`
      : 'Hola! Quisiera información sobre sus productos.';
    window.open(`https://wa.me/51920994032?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <span className="logo-g">G</span>antal
          </div>
          <nav className="nav">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`nav-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </nav>
          <button className="contact-btn" onClick={() => handleWhatsApp(null)}>
            Contactar
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-sub">Colección 2024 · Lima, Perú</p>
          <h1>Viste con <span>estilo</span><br />y calidad</h1>
          <p className="hero-desc">Camisas, pantalones, casacas, blazers y corbatas de la más alta calidad. Marcas Gantal y CIRK Store.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => document.getElementById('productos').scrollIntoView({ behavior:'smooth' })}>
              Ver Colección
            </button>
            <button className="btn-outline" onClick={() => handleWhatsApp(null)}>
              💬 WhatsApp
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=700&fit=crop" alt="Ropa premium" />
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="cats-bar" id="productos">
        <div className="container">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`cat-chip ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.emoji}</span> {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTOS */}
      <section className="products-section">
        <div className="container">
          <h2 className="section-title">
            {categories.find(c => c.id === activeCategory)?.label}
          </h2>
          <div className="product-grid">
            {(products[activeCategory] || []).map(p => (
              <div className="product-card" key={p.id}>
                {p.tag && <span className="product-tag">{p.tag}</span>}
                <div className="product-img">
                  <img src={p.img} alt={p.name} loading="lazy" />
                  <div className="product-overlay">
                    <button className="btn-wa" onClick={() => handleWhatsApp(p.name)}>
                      💬 Consultar precio
                    </button>
                  </div>
                </div>
                <div className="product-info">
                  <h3>{p.name}</h3>
                  <p className="price">{p.price}</p>
                  <button className="btn-ask" onClick={() => handleWhatsApp(p.name)}>
                    Pedir por WhatsApp
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARCAS */}
      <section className="brands">
        <div className="container">
          <p>Nuestras Marcas</p>
          <div className="brands-list">
            <span>GANTAL</span>
            <span>·</span>
            <span>CIRK STORE</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-cols">
            <div>
              <h4>Gantal Store</h4>
              <p>Ropa de calidad premium para hombre y mujer. Lima, Perú.</p>
            </div>
            <div>
              <h4>Colecciones</h4>
              {categories.map(c => (
                <p key={c.id} style={{cursor:'pointer'}} onClick={() => { setActiveCategory(c.id); window.scrollTo(0,0); }}>{c.label}</p>
              ))}
            </div>
            <div>
              <h4>Contacto</h4>
              <p>📱 +51 920 994 032</p>
              <p>📍 Lima, Perú</p>
              <button className="btn-footer-wa" onClick={() => handleWhatsApp(null)}>
                💬 Escribir por WhatsApp
              </button>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2024 Gantal & CIRK Store · Lima, Perú</p>
          </div>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE WHATSAPP */}
      <button className="wa-float" onClick={() => handleWhatsApp(null)} title="Contactar por WhatsApp">
        <svg viewBox="0 0 24 24" fill="white" width="28" height="28">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004A7.923 7.923 0 004.05 9.128L2 15.544l6.615-1.735a7.93 7.93 0 003.432.777h.004c4.358 0 7.908-3.549 7.91-7.907A7.898 7.898 0 0012.051 6.98z"/>
        </svg>
      </button>
    </div>
  );
}
