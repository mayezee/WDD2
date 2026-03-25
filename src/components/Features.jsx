import "./Features.css";

const features = [
  {
    icon: "🚀",
    title: "Fast Setup",
    text: "Get products online quickly with reusable templates and API-first design.",
  },
  {
    icon: "🛒",
    title: "Shopping Cart",
    text: "Add, update, and persist cart items across sessions with localStorage.",
  },
  {
    icon: "🔐",
    title: "Secure Auth",
    text: "JWT-based login workflow with protected routes and session checks.",
  },
  {
    icon: "⚙️",
    title: "Admin Panel",
    text: "Admin CRUD for product management with RESTful API endpoints.",
  },
];

export default function Features() {
  return (
    <section className="features-section" id="features">
      <div className="features-inner">
        <h2 className="features-title">Core App Features</h2>
        <p className="features-subtitle">
          Designed for a full e-commerce workflow with user auth, cart, checkout
          and product listings.
        </p>
        <div className="features-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-text">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
