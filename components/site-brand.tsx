import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';

export function SiteBrand() {
  return (
    <Link className="brand" href="/" aria-label={`${siteConfig.name} 홈`}>
      <img
        className="brand-mark"
        src="/nhatrang-mark.svg"
        width="44"
        height="44"
        alt=""
        aria-hidden="true"
      />
      <span className="brand-text">
        <b className="brand-name">
          나트랑 <span className="brand-accent">라이프</span>
        </b>
        <small className="brand-en">NHA TRANG LIFE</small>
      </span>
    </Link>
  );
}
