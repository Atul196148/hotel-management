import "../styles/Hero.css";

function Hero({ location, setLocation }) {
  return (
    <section className="hero">
      <h1 className="hero-title">StayFinder</h1>

      <p className="hero-text">
        Search hotels by location
      </p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter Location (e.g. Noida)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
    </section>
  );
}

export default Hero;