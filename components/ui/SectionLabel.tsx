interface SectionLabelProps {
  children: React.ReactNode;
  centered?: boolean;
  withLines?: boolean;
}

export default function SectionLabel({ children, centered = false, withLines = false }: SectionLabelProps) {
  if (withLines) {
    return (
      <div className={"flex items-center gap-4 " + (centered ? "justify-center" : "")}>
        <div className="w-8 h-px bg-gold" />
        <span className="section-label">{children}</span>
        <div className="w-8 h-px bg-gold" />
      </div>
    );
  }
  return (
    <div className={"flex items-center gap-4 " + (centered ? "justify-center" : "")}>
      <div className="w-8 h-px bg-gold" />
      <span className="section-label">{children}</span>
    </div>
  );
}











