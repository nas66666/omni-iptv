import { Link } from 'react-router-dom';

// Router <Link> for page routes, plain <a> for "/#section" anchors on the home page.
export default function SmartLink({ href, children, ...props }) {
  if (href.startsWith('/#') || href.startsWith('#') || href.startsWith('http')) {
    return <a href={href} {...props}>{children}</a>;
  }
  return <Link to={href} {...props}>{children}</Link>;
}
