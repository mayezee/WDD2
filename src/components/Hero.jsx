import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Build your store, scale your business,{" "}
          <span className="hero-accent">grow faster</span>.
        </h1>
        <p className="hero-subtitle">
          A modern commerce experience with powerful tools for products, users,
          and orders. Start with our demo and connect your backend APIs.
        </p>
        <div className="hero-cta">
          <a className="cta-btn cta-primary" href="#features">
            Explore Features
          </a>
          <a className="cta-btn cta-outline" href="#contact">
            Contact Sales
          </a>
        </div>
      </div>
    </section>
  );
}
