// Shows a real photo when `src` is set (drop files in /public/images and reference "/images/x.jpg"),
// otherwise renders the gradient placeholder passed as children.
export default function Img({ src, alt = '', className = '', children }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
  return children;
}
