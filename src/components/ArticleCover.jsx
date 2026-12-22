import Icon from './Icon.jsx';

// Cover placeholder in the red/black guide style. Uses article.image when set.
export default function ArticleCover({ article, className = '', large = false }) {
  if (article.image) {
    return <img src={article.image} alt={article.title} className={`h-full w-full object-cover ${className}`} />;
  }
  return (
    <div className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-black via-[#0c0f18] to-[#141826] ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(225,29,72,0.35),transparent_55%)]" />
      <div className={`absolute left-[7%] top-1/2 z-10 max-w-[60%] -translate-y-1/2 ${large ? 'sm:left-[6%]' : ''}`}>
        <span className="block h-0.5 w-8 bg-brand-500" />
        <p className={`mt-3 font-bold leading-tight ${large ? 'text-2xl sm:text-4xl' : 'text-lg'}`}>{article.title}</p>
        <p className="mt-2 text-xs text-brand-500">Omni IPTV · {article.category}</p>
      </div>
      <Icon
        name={article.art}
        className={`absolute top-1/2 -translate-y-1/2 text-brand-500 ${large ? 'right-[6%] h-40 w-40 sm:h-56 sm:w-56' : '-right-4 h-28 w-28'}`}
        strokeWidth={1.2}
      />
    </div>
  );
}
