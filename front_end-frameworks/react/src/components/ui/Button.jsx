/* Button.jsx Compenent */

function Button({ href, children, variant = "primary", className = "" }) {
  return (
    <a
      href={href}
      className={`btn-${variant} ${className}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export default Button;
