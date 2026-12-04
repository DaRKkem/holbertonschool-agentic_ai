/* SectionTitle.jsx Compenent */

function SectionTitle({ children, className = "", as: Tag = "h2" }) {
  return <Tag className={`section-title ${className}`}>{children}</Tag>;
}

export default SectionTitle;
