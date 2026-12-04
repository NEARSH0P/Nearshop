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

// Íconos de redes sacados de src/assets/iconos (Figma): lucide ya no trae logos de marcas
export function IconoInstagram({ className }: IconoProps) {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.66667 1.75H9.33333C10.9442 1.75 12.25 3.05584 12.25 4.66667V9.33333C12.25 10.9442 10.9442 12.25 9.33333 12.25H4.66667C3.05584 12.25 1.75 10.9442 1.75 9.33333V4.66667C1.75 3.05584 3.05584 1.75 4.66667 1.75Z" />
      <path d="M9.33334 6.99996C9.33334 8.28862 8.28867 9.33329 7.00001 9.33329C5.71134 9.33329 4.66667 8.28862 4.66667 6.99996C4.66667 5.71129 5.71134 4.66663 7.00001 4.66663C8.28867 4.66663 9.33334 5.71129 9.33334 6.99996Z" />
      <path d="M9.91667 4.08337H9.92251" />
    </svg>
  );
}

export function IconoFacebook({ className }: IconoProps) {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M8.16666 12.8334V7.58337H9.91666L10.5 5.25004H8.16666V3.50004C8.16666 2.91671 8.74999 2.33337 9.33333 2.33337H10.5V0.583374H8.74999C6.41666 0.583374 5.83333 2.33337 5.83333 3.50004V5.25004H4.08333V7.58337H5.83333V12.8334" />
    </svg>
  );
}
