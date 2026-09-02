import styles from "./site-header.module.css";

export function NavigationLogo() {
  return (
    <span className={styles.logo} aria-hidden="true">
      <svg viewBox="0 0 40 40" role="presentation">
        <defs>
          <linearGradient id="navigation-logo-gradient" x1="5" y1="4" x2="35" y2="37" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c4b5fd" />
            <stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <rect className={styles.logoSurface} x="1" y="1" width="38" height="38" rx="11" />
        <path className={styles.logoR} d="M10.5 29V11h7.25c4.25 0 6.75 2.2 6.75 5.75s-2.5 5.75-6.75 5.75H14m5.25 0L25 29" />
        <path className={styles.logoA} d="m22.75 29 6.1-18 6.15 18M25.2 22.5h7.25" />
        <circle className={styles.logoDot} cx="33.8" cy="8.2" r="1.7" />
      </svg>
    </span>
  );
}
