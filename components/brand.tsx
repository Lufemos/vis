import Link from "next/link";

type BrandProps = {
  compact?: boolean;
  href?: string;
  inverse?: boolean;
};

export function Brand({ compact = false, href = "/", inverse = false }: BrandProps) {
  return (
    <Link className={`brand ${inverse ? "brand--inverse" : ""}`} href={href}>
      <span className="brand__mark" aria-hidden="true">
        <span>V</span>
        <i />
      </span>
      {!compact && (
        <span className="brand__type">
          <strong>VIS</strong>
          <small>Pharma Compass</small>
        </span>
      )}
    </Link>
  );
}
