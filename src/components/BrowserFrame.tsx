import s from "./BrowserFrame.module.css";

/* Chrome for embedding a live web surface (a site screenshot, a booking
   form) so it reads as "a real page" rather than a loose image or iframe
   dropped on the layout. */

export default function BrowserFrame({
  children,
  label,
  className,
}: {
  children: React.ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <figure className={`${s.browser} ${className ?? ""}`}>
      <span className={s.browserBar} aria-hidden="true">
        <i />
        <i />
        <i />
        {label && <span className={s.browserLabel}>{label}</span>}
      </span>
      {children}
    </figure>
  );
}
