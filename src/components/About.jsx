export default function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85"
          alt="Wildlife in nature"
          loading="lazy"
        />
      </div>

      <div className="about-content">

        <p className="section-label">
          BEHIND THE LENS
        </p>

        <h2>
          Not everything
          <br />
          needs to be
          <br />
          <span>extraordinary.</span>
        </h2>

        <p>
          Sometimes the most beautiful things are the ones
          we almost overlook. A passing light, a quiet road,
          a distant mountain or a fleeting moment.
        </p>

        <p>
          Atypical Lights is a personal visual journal
          dedicated to observing the world differently
          and capturing moments that feel worth keeping.
        </p>

        <div className="about-signature">
          Atypical Lights
        </div>

      </div>

    </section>
  );
}