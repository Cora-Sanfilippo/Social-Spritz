import Link from "next/link";

import s from "./Button.module.css";

export default function Button({
  href,
  children,
  ghost = false,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  ghost?: boolean;
  dark?: boolean;
}) {
  const cls = [s.btn, ghost ? s.ghost : "", dark ? s.dark : ""].join(" ");
  return (
    <Link href={href} className={`brandcaps ${cls}`}>
      <span className={s.label}>{children}</span>
    </Link>
  );
}
