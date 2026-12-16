import { Link } from 'react-router-dom';
import './Tag.css';

export default function Tag({ label, active = false, onClick, to }) {
  const className = `tag${active ? ' tag--active' : ''}${onClick || to ? ' tag--clickable' : ''}`;
  if (to)
    return (
      <Link className={className} to={to}>
        {label}
      </Link>
    );
  if (onClick) {
    return (
      <button type="button" className={className} aria-pressed={active} onClick={onClick}>
        {label}
      </button>
    );
  }
  return <span className={className}>{label}</span>;
}
