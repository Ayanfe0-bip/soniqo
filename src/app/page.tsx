
const featuredArtists = [
  { name: "Discover New Voices", category: "Emerging artists" },
  { name: "Independent Sounds", category: "Independent music" },
  { name: "Global Frequencies", category: "Music without borders" },
];

const musicCategories = [
  "Afrobeats",
  "Hip-Hop",
  "R&B",
  "Pop",
  "Electronic",
  "Gospel",
  "Alternative",
  "Jazz",
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        >
          <source src="/media/soniqo-hero.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <header className="site-header">
          <a href="/" className="brand" aria-label="SONIQO homepage">
            <img
              src="/brand/soniqo-logo.png"
              alt="SONIQO"
              className="brand-logo"
            />
          </a>

          <nav className="main-nav" aria-label="Main navigation">
            <a href="#home" className="nav-active">Home</a>
            <a href="#discover">Discover</a>
            <a href="#artists">Artists</a>
            <a href="#about">About</a>
          </nav>

          <div className="header-actions">
            <a href="#discover" className="header-signin">Explore music</a>
            <a href="#artists" className="header-artist-btn">
              For Artists
            </a>
          </div>
        </header>

        <div className="hero-content container">
          <p className="hero-eyebrow">
            INDEPENDENT MUSIC. GLOBAL CULTURE.
          </p>

          <h1>
            Every sound
            <br />
            deserves to be <span>heard.</span>
          </h1>

          <p className="hero-description">
            Discover extraordinary music, find your next favourite artist,
            and experience sounds from every corner of the world.
          </p>

          <div className="hero-actions">
            <a href="#discover" className="btn btn-primary hero-main-btn">
              Explore music <span aria-hidden="true">→</span>
            </a>
            <a href="#artists" className="btn btn-secondary hero-second-btn">
              Discover artists
            </a>
          </div>

          <div className="hero-bottom-note">
            <span className="hero-line" />
            <span>ONE WORLD. COUNTLESS SOUNDS.</span>
          </div>
        </div>

        <div className="hero-side-label">THE SOUND OF EVERYWHERE</div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner">
          <p>Music has no borders.</p>
          <span>Neither should discovery.</span>
        </div>
      </section>

      <section className="section discover-section" id="discover">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR NEXT FAVOURITE SOUND</p>
              <h2 className="section-title">Explore the world of music.</h2>
              <p className="section-description">
                Different cultures. Different voices. One destination.
              </p>
            </div>
            <span className="section-link">SONIQO DISCOVERY</span>
          </div>

          <div className="category-list">
            {musicCategories.map((category) => (
              <a
                href="#discover"
                className="category-item"
                key={category}
              >
                {category}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>

          <div className="discovery-placeholder">
            <div className="discovery-placeholder-content">
              <span className="placeholder-label">COMING INTO FOCUS</span>
              <h3>A world of music awaits.</h3>
              <p>
                New discoveries, independent releases and remarkable artists
                will find their home here.
              </p>
            </div>
            <div className="placeholder-index">01 / DISCOVERY</div>
          </div>
        </div>
      </section>

      <section className="section artists-section" id="artists">
        <div className="container">
          <div className="artist-feature">
            <div className="artist-feature-copy">
              <p className="eyebrow">BUILT FOR THE SOUND OF TOMORROW</p>
              <h2>
                Great music
                <br />
                deserves a <span>global stage.</span>
              </h2>
              <p>
                SONIQO gives independent artists a place to share their
                sound, reach listeners and grow beyond borders.
              </p>
              <a href="#artist-opportunity" className="btn btn-primary">
                For independent artists <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="artist-feature-visual">
              <div className="artist-visual-top">INDEPENDENCE SOUNDS DIFFERENT.</div>
              <div className="artist-visual-center">
                <span>THE</span>
                <strong>ARTIST</strong>
                <span>COMES FIRST.</span>
              </div>
              <div className="artist-visual-bottom">
                <span>SONIQO ORIGINAL VISION</span>
                <span>EST. 2026</span>
              </div>
            </div>
          </div>

          <div className="section-heading artist-heading">
            <div>
              <p className="eyebrow">A GLOBAL MUSIC COMMUNITY</p>
              <h2 className="section-title">The world is listening.</h2>
              <p className="section-description">
                A home for voices, creativity and independent expression.
              </p>
            </div>
          </div>

          <div className="artist-principles">
            {featuredArtists.map((item, index) => (
              <article className="principle-card" key={item.name}>
                <span className="principle-number">
                  0{index + 1}
                </span>
                <h3>{item.name}</h3>
                <p>{item.category}</p>
                <span className="principle-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-inner">
          <p className="eyebrow">MORE THAN A STREAMING DESTINATION</p>
          <h2>
            Sound connects
            <br />
            <span>the world.</span>
          </h2>
          <p>
            SONIQO is an independent music platform built around discovery,
            creativity and the belief that every artist deserves the
            opportunity to be heard.
          </p>
        </div>
      </section>

      <section className="artist-cta" id="artist-opportunity">
        <div className="container artist-cta-inner">
          <div>
            <p className="eyebrow">YOUR MUSIC. YOUR MOMENT.</p>
            <h2>Ready to be heard?</h2>
            <p>
              SONIQO is building a global home for independent music.
              Artist registration and music submissions are coming soon.
            </p>
          </div>
          <span className="cta-mark">SONIQO.</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <img
              src="/brand/soniqo-logo.png"
              alt="SONIQO"
              className="footer-logo"
            />
            <p>Every Sound Deserves to Be Heard.</p>
          </div>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#discover">Discover</a>
            <a href="#artists">Artists</a>
            <a href="#about">About</a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 SONIQO. All rights reserved.</span>
          <span>Developed by Ayanfe Innovation Labs Limited.</span>
        </div>
      </footer>
    </main>
  );
}
