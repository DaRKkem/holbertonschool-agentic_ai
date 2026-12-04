/* SocialLink.jsx Compenent */

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-8 h-8 flex-center rounded-md border border-line bg-bg hover:bg-accent transition"
    >
      <i className={`bi ${icon}`}></i>
    </a>
  );
}

export default SocialLink;
