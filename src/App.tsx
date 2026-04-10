import { useState } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollyCanvas } from './ScrollyCanvas';
import { Settings, Droplets, Wrench, ShieldAlert } from 'lucide-react';

gsap.registerPlugin(ScrollToPlugin);

function App() {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  const scrollToSection = (id: string) => {
    gsap.to(window, { duration: 1.5, scrollTo: `#${id}`, ease: "power2.inOut" });
  };

  return (
    <>
      {!loaded && (
        <div className="loading-overlay">
          <div className="loading-text">{progress}%</div>
          <div className="loading-bar-container">
            <div className="loading-bar" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}

      {/* Canvas Background */}
      <ScrollyCanvas onLoaded={() => setLoaded(true)} onProgress={setProgress} />

      {/* Content wrapper taking up total height matching canvas interaction size */}
      <div className="content-wrapper" style={{ visibility: loaded ? 'visible' : 'hidden' }}>
        
        {/* Navigation placeholder ? Or use buttons */}
        <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 100 }}>
          <button className="cta-btn" style={{ padding: '0.5rem 1rem', fontSize: '1rem', marginTop: 0 }} onClick={() => scrollToSection('top')}>
            Scroll to Top
          </button>
        </div>

        <section id="top" className="hero-section">
          <h1>Build Your Machine</h1>
          <p className="subtitle">Custom motorcycles crafted to reflect your identity</p>
          <button className="cta-btn" onClick={() => scrollToSection('process')}>Start Your Build</button>
        </section>
        
        <div className="spacer"></div>

        <section id="about" className="about-section">
          <div className="glass-panel">
            <h2 className="section-title">The Workshop</h2>
            <p className="subtitle" style={{ color: '#fff', fontSize: '1.2rem', lineHeight: 1.6 }}>
              Born from grease and grit, our underground studio is a sanctuary for metal and machinery. We don't just build bikes; we forge mechanical beasts. Every weld, every stroke of paint is a testament to unyielding hand-built craftsmanship. Embody power, speed, and absolute individuality.
            </p>
          </div>
        </section>

        <div className="spacer"></div>

        <section id="services">
          <h2 className="section-title orange">Arsenal</h2>
          <div className="services-grid">
            <div className="service-card">
              <Wrench className="service-icon" size={48} />
              <h3>Custom Builds</h3>
              <p>From frame-up chassis design to raw metal shaping. Your ultimate vision carved into reality.</p>
            </div>
            <div className="service-card">
              <Settings className="service-icon" size={48} />
              <h3>Tuning & Performance</h3>
              <p>Extracting every ounce of torque. Engine overhauls, exhaust fabrication, and radical mapping.</p>
            </div>
            <div className="service-card">
              <Droplets className="service-icon" size={48} />
              <h3>Painting & Detailing</h3>
              <p>Deep gloss, matte black, or distressed grunge. Meticulous aesthetic perfection.</p>
            </div>
            <div className="service-card">
              <ShieldAlert className="service-icon" size={48} />
              <h3>Restoration</h3>
              <p>Breathing vicious new life into dead iron. Modernizing classics with brutal authority.</p>
            </div>
          </div>
        </section>

        <div className="spacer"></div>

        <section id="gallery">
          <h2 className="section-title">Machines</h2>
          <div className="gallery-grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div className="gallery-item" key={i}>
                {/* using the 1st, 40th, 80th etc frames for gallery just as an example */}
                <img src={`/screens/ezgif-frame-${String(Math.min(i * 30, 240)).padStart(3, '0')}.jpg`} alt="Motorcycle custom buildup" />
                <div className="gallery-overlay">
                  <h4>Build #{i}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="spacer"></div>

        <section id="process">
          <h2 className="section-title orange">The Ritual</h2>
          <div className="process-list">
            <div className="process-item">
              <span className="process-num">01</span>
              <div>
                <h3 style={{fontSize:'2rem', margin:0, marginBottom:'0.5rem'}}>Consultation</h3>
                <p>We lock down the style and stance of your future machine. No compromises.</p>
              </div>
            </div>
            <div className="process-item">
              <span className="process-num">02</span>
              <div>
                <h3 style={{fontSize:'2rem', margin:0, marginBottom:'0.5rem'}}>Design</h3>
                <p>Digital mock-ups to rough sketches. Planning out every component to perfection.</p>
              </div>
            </div>
            <div className="process-item">
              <span className="process-num">03</span>
              <div>
                <h3 style={{fontSize:'2rem', margin:0, marginBottom:'0.5rem'}}>Build</h3>
                <p>Sparks fly. The assembly hits the lift where fabrication and wrenching happen.</p>
              </div>
            </div>
            <div className="process-item">
              <span className="process-num">04</span>
              <div>
                <h3 style={{fontSize:'2rem', margin:0, marginBottom:'0.5rem'}}>Delivery</h3>
                <p>The roll-out. The final shakedown before handing you the keys to your beast.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="spacer"></div>

        <section id="testimonials" className="testimonials-section">
          <h2 className="section-title">Echoes</h2>
          <div className="glass-panel testimonial-card">
            <p className="testimonial-quote">"They didn't just build a motorcycle, they cast my soul into steel and fire. Unbelievable craftsmanship."</p>
            <p className="testimonial-author">- JD, Night Rider</p>
          </div>
        </section>

        <div className="spacer"></div>

        <section id="contact">
          <h2 className="section-title orange">Enlist</h2>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="YOUR NAME" className="input-field" required />
            <input type="tel" placeholder="PHONE NUMBER" className="input-field" required />
            <textarea placeholder="DESCRIBE YOUR VISION" className="input-field" required></textarea>
            <button type="submit" className="cta-btn" style={{marginTop:'1rem'}}>Get Your Custom Bike</button>
          </form>
        </section>

      </div>
    </>
  );
}

export default App;
