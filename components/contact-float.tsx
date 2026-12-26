import { siteConfig } from '@/lib/site-config';

export function ContactFloat() {
  return (
    <nav className="contact-float" aria-label="메신저 문의">
      <a
        className="contact-float-btn contact-float-kakao"
        href={siteConfig.kakaoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="카카오톡으로 문의하기, 새 창"
      >
        <svg className="contact-float-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.8 5.3 4.6 6.7L6 21l4.2-2.2c.6.1 1.2.1 1.8.1 5.5 0 10-3.6 10-8s-4.5-8-10-8Z"
          />
        </svg>
        <span className="contact-float-label contact-float-label-full">카카오톡</span>
        <span className="contact-float-label contact-float-label-short">카톡</span>
      </a>
      <a
        className="contact-float-btn contact-float-telegram"
        href={siteConfig.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="텔레그램으로 문의하기, 새 창"
      >
        <svg className="contact-float-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M21.8 4.3 2.9 11.6c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.9 5.7c.2.7.4.9 1 .9.6 0 .8-.2 1.1-.6l2.7-2.6 5.6 4.1c1 .6 1.8.3 2-.9l3.7-17.3c.4-1.5-.6-2.2-1.7-1.6Z"
          />
        </svg>
        <span className="contact-float-label">텔레그램</span>
      </a>
    </nav>
  );
}
