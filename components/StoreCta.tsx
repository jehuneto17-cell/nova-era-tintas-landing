import { STORE_URLS } from "@/lib/stores";

type StoreCtaProps = {
  className?: string;
  /** Quando true, não renderiza o texto "Ver produtos" — usado sobre um botão já desenhado numa imagem. */
  visuallyHidden?: boolean;
  /** Texto do link (padrão "Ver produtos"). */
  label?: string;
  "aria-label"?: string;
};

export function StoreCta({ className, visuallyHidden, label: texto = "Ver produtos", "aria-label": ariaLabel }: StoreCtaProps) {
  const label = visuallyHidden ? null : texto;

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
