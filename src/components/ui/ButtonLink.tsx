type ButtonLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "solid" | "outline";
};

const variants = {
  primary: "bg-accent-gradient text-white shadow-lg shadow-orange-900/15 hover:brightness-110",
  solid: "bg-accent text-white shadow-md shadow-orange-900/10 hover:brightness-110",
  outline: "border border-border-strong bg-surface/60 text-foreground hover:border-accent hover:text-accent",
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return (
    <a
      {...props}
      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 font-display text-sm font-bold tracking-wide uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]} ${className}`}
    />
  );
}
