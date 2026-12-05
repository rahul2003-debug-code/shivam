import { useState } from 'react';
import { Sparkles, Camera, X } from 'lucide-react';
import { WEDDING_DATA } from '../config/weddingData';

export default function MomentsGallery() {
  const { momentsGallery } = WEDDING_DATA;
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section
      id="moments"
      style={{
        position: 'relative',
        padding: 'clamp(36px, 6vw, 64px) 0',
        zIndex: 10
      }}
    >
      <div className="container">
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div className="royal-badge" style={{ marginBottom: '12px' }}>
            <Sparkles size={14} color="var(--gold-light)" />
            <span>शुभ सगाई एवं पारिवारिक छवियाँ</span>
            <Sparkles size={14} color="var(--gold-light)" />
          </div>

          <h2
            className="gold-text-gradient"
            style={{
              fontFamily: 'var(--font-hindi-display)',
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              margin: '0 0 10px 0'
            }}
          >
            मधुर स्मृतियाँ (Royal Moments)
          </h2>

          <div className="sacred-divider">
            <span style={{ color: 'var(--gold-primary)', fontSize: '1.2rem' }}>📸</span>
          </div>
        </div>

        {/* Photo Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(20px, 4vw, 32px)',
            maxWidth: '1000px',
            margin: '0 auto',
            alignItems: 'stretch'
          }}
        >
          {momentsGallery.map((item) => (
            <div
              key={item.id}
              className="royal-card"
              onClick={() => setSelectedPhoto(item)}
              style={{
                padding: '16px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div className="corner-ornament-tr" />
              <div className="corner-ornament-bl" />

              <div
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '2px solid var(--gold-border)',
                  background: '#120003',
                  height: 'clamp(300px, 46vw, 420px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="img-royal-zoom"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: item.aspect === 'portrait' ? 'contain' : 'cover',
                    objectPosition: 'center',
                    display: 'block'
                  }}
                />
              </div>

              <div style={{ textAlign: 'center', marginTop: '14px', padding: '0 6px' }}>
                <div
                  className="gold-glow-text"
                  style={{
                    fontFamily: 'var(--font-hindi-display)',
                    fontSize: '1.2rem',
                    marginBottom: '4px'
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-hindi-body)',
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Camera size={14} color="var(--gold-primary)" />
                  <span>{item.subtitle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999998,
            background: 'rgba(10, 0, 2, 0.92)',
            backdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '820px',
              width: '100%',
              background: '#1b0105',
              border: '2px solid var(--gold-primary)',
              borderRadius: '20px',
              padding: '16px',
              textAlign: 'center'
            }}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(42, 1, 8, 0.85)',
                border: '1px solid var(--gold-border)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                color: 'var(--gold-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Close photo"
            >
              <X size={18} />
            </button>

            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.title}
              style={{
                maxWidth: '100%',
                maxHeight: '78vh',
                objectFit: 'contain',
                borderRadius: '12px'
              }}
            />

            <div
              className="gold-glow-text"
              style={{
                fontFamily: 'var(--font-hindi-display)',
                fontSize: '1.2rem',
                marginTop: '12px'
              }}
            >
              {selectedPhoto.title}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
