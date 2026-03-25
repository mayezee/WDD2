import "../components/Button.css";

export default function Button({
  children,
  variant = "primary",
  loading,
  ...props
}) {
  return (
    <button className={`btn btn-${variant}`} disabled={loading} {...props}>
      {loading ? <span className="spinner">Loading...</span> : children}
    </button>
  );
}
