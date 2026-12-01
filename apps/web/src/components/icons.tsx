type IconoProps = { className?: string };

export function IconoTienda({ className }: IconoProps) {
  return (
    <svg
      viewBox="0 0 21 21"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.625 8.75V18.375H18.375V8.75M7 18.375V12.25H14V18.375M1.75 8.75L4.375 2.625H16.625L19.25 8.75C18.0833 11.0833 16.625 11.0833 14.875 8.75C13.125 11.0833 11.6667 11.0833 10.5 8.75C8.75 11.0833 7.29167 11.0833 6.125 8.75C4.375 11.0833 2.91667 11.0833 1.75 8.75Z" />
    </svg>
  );
}

export function IconoLupa({ className }: IconoProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.75 7.875C12.75 10.5674 10.5674 12.75 7.875 12.75C5.18261 12.75 3 10.5674 3 7.875C3 5.18261 5.18261 3 7.875 3C10.5674 3 12.75 5.18261 12.75 7.875Z" />
      <path d="M12 12L15.75 15.75" />
    </svg>
  );
}
