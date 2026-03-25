import "./Footer.css";

export default function Footer() {
  return (
    <footer className="landing-footer" id="contact">
      <div className="footer-content">
        <p className="footer-brand">ShopifyPlus</p>
        <p className="footer-copy">
          © {new Date().getFullYear()} ShopifyPlus. Built for learning and
          prototyping.
        </p>
      </div>
    </footer>
  );
}
