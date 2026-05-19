interface LogoProps {
  height?: number;
  maxWidth?: number;
  className?: string;
}

export const Logo = ({
  height = 36,
  maxWidth = 160,
  className = "",
}: LogoProps) => (
  <img
    src="/logo.svg"
    alt="Sendflow"
    className={className}
    style={{
      display: "block",
      height,
      width: "auto",
      maxWidth,
      objectFit: "contain",
    }}
  />
);
