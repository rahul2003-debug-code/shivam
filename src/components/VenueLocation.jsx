import { useState } from 'react';
import { MapPin, Navigation, Copy, Check, Car, Train, Plane, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../config/weddingData';

export default function VenueLocation() {
  const { venue } = WEDDING_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(`${venue.name}, ${venue.locationDetails}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="venue"
      style={{
        position: 'relative',
        padding: 'clamp(40px, 6vw, 70px) 0',
        zIndex: 10
      }}
    >
      <div className="container">
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div className="royal-badge" style={{ marginBottom: '12px' }}>
            <Sparkles size={14} color="var(--gold-light)" />
            <span>स्थान एवं मार्ग निर्देश</span>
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
            वैवाहिक स्थल (Venue)
          </h2>

          <div className="sacred-divider">
            <span style={{ color: 'var(--gold-primary)', fontSize: '1.2rem' }}>📍</span>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: 'clamp(24px, 4vw, 36px)',
            maxWidth: '1000px',
            margin: '0 auto'
          }}
        >
          {/* Venue Details & Direction Box */}
          <div className="royal-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="corner-ornament-tr" />
            <div className="corner-ornament-bl" />

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div
                style={{
                  background: 'var(--gold-gradient)',
                  borderRadius: '50%',
                  width: '38px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#2A0108',
                  flexShrink: 0
                }}
              >
                <MapPin size={20} />
              </div>
              <div>
                <h3
                  className="gold-glow-text"
                  style={{
                    fontFamily: 'var(--font-hindi-display)',
                    fontSize: '1.45rem',
                    margin: 0
                  }}
                >
                  {venue.name}
                </h3>
                <span
                  style={{
                    fontFamily: 'var(--font-modern)',
                    fontSize: '0.85rem',
                    color: 'var(--gold-light)'
                  }}
                >
                  {venue.shortCity}
                </span>
              </div>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-hindi-body)',
                fontSize: '1.05rem',
                color: 'var(--cream-ivory)',
                lineHeight: 1.7,
                marginBottom: '14px'
              }}
            >
              <strong>मुख्य विवाह स्थल :</strong> {venue.name}, {venue.locationDetails}
            </p>

            <div
              style={{
                background: 'rgba(212, 175, 55, 0.1)',
                border: '1px dashed var(--gold-border)',
                borderRadius: '14px',
                padding: '12px 14px',
                marginBottom: '16px'
              }}
            >
              <div style={{ color: 'var(--gold-light)', fontSize: '0.86rem', fontWeight: 600, marginBottom: '4px' }}>
                🚩 बारात एकत्रित / प्रस्थान स्थल (अपराह्न 3:00 बजे) :
              </div>
              <div style={{ color: 'var(--cream-ivory)', fontSize: '0.92rem', marginBottom: '8px' }}>
                {venue.baratHaltName} — {venue.baratHaltDetails}
              </div>
              <a
                href={venue.baratHaltMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--gold-light)',
                  fontSize: '0.82rem',
                  textDecoration: 'underline'
                }}
              >
                अपेक्षा पैलेस (फरेंदा) का मैप देखें →
              </a>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-hindi-body)',
                fontSize: '0.92rem',
                color: 'var(--text-muted)',
                lineHeight: 1.6,
                marginBottom: '22px'
              }}
            >
              💡 <strong>मार्ग निर्देश :</strong> {venue.directionsNote}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: 'auto' }}>
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold"
                style={{ flex: '1 1 180px' }}
              >
                <Navigation size={18} />
                <span>GPS नेविगेशन शुरू करें</span>
              </a>

              <button
                onClick={handleCopyAddress}
                className="btn-royal-outline"
                style={{ flex: '1 1 140px' }}
              >
                {copied ? <Check size={18} color="#4ade80" /> : <Copy size={18} />}
                <span>{copied ? 'पता कॉपी हो गया!' : 'पता कॉपी करें'}</span>
              </button>
            </div>
          </div>

          {/* Transit & Travel Assistance */}
          <div className="royal-card">
            <div className="corner-ornament-tr" />
            <div className="corner-ornament-bl" />

            <h4
              style={{
                fontFamily: 'var(--font-hindi-display)',
                fontSize: '1.35rem',
                color: 'var(--gold-light)',
                marginBottom: '18px'
              }}
            >
              आवागमन एवं निकटतम स्टेशन :
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    background: 'rgba(212, 175, 55, 0.15)',
                    borderRadius: '50%',
                    width: '38px',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Train size={18} color="var(--gold-primary)" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--gold-light)', fontSize: '0.95rem' }}>
                    आनन्द नगर जंक्शन (Anand Nagar Jn / ANDN)
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    फरेंदा / आनन्द नगर क्षेत्र का निकटतम रेलवे स्टेशन (विवाह स्थल के अत्यंत समीप)
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    background: 'rgba(212, 175, 55, 0.15)',
                    borderRadius: '50%',
                    width: '38px',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Train size={18} color="var(--gold-primary)" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--gold-light)', fontSize: '0.95rem' }}>
                    गोरखपुर जंक्शन (Gorakhpur Jn / GKP)
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    नकहा रेलवे स्टेशन रोड, बरगदवा एवं गोरखपुर–सोनौली राजमार्ग द्वारा सुगम मार्ग
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    background: 'rgba(212, 175, 55, 0.15)',
                    borderRadius: '50%',
                    width: '38px',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Plane size={18} color="var(--gold-primary)" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--gold-light)', fontSize: '0.95rem' }}>
                    महायोगी गोरखनाथ हवाई अड्डा, गोरखपुर (GOP)
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    गोरखपुर एयरपोर्ट से टैक्सी एवं कैब सेवा उपलब्ध
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    background: 'rgba(212, 175, 55, 0.15)',
                    borderRadius: '50%',
                    width: '38px',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Car size={18} color="var(--gold-primary)" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--gold-light)', fontSize: '0.95rem' }}>
                    पार्किंग एवं वाहन सुविधा
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    कृष्णा पैलेस एवं अपेक्षा पैलेस परिसर में वाहन पार्किंग की समुचित व्यवस्था उपलब्ध है।
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
