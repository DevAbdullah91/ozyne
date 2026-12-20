export function BrandLogo({
  className = "shrink-0 size-30",
}: {
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label="Ozyne Solutions"
      className={className}
      style={{
        display: "inline-block",
        background: "url('/images/ozyne.jpg') center 25% / 160% auto no-repeat",
      }}
    />
  );
}
