import { STORE_URLS } from "@/lib/stores";

type StoreCtaProps = {
  className?: string;
  /** Quando true, não renderiza o texto "Ver produtos" — usado sobre um botão já desenhado numa imagem. */
  visuallyHidden?: boolean;
  "aria-label"?: string;
};

export function StoreCta({ className, visuallyHidden, "aria-label": ariaLabel }: StoreCtaProps) {
  const label = visuallyHidden ? null : "Ver produtos";

  return (
    <>
      <a
        href={STORE_URLS.web}
        aria-label={ariaLabel}
        className={`hidden md:inline-flex ${className ?? ""}`}
      >
        {label}
      </a>
      <a
        href={STORE_URLS.mobile}
        aria-label={ariaLabel}
        className={`inline-flex md:hidden ${className ?? ""}`}
      >
        {label}
      </a>
    </>
  );
}
