import type {
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  ReactNode,
} from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type CommonProps = {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

function cx(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(" ");
}

export function SectionLabel({ children, className, style }: CommonProps) {
  return (
    <span
      className={cx("font-kalameh font-bold ui-section-label", className)}
      style={style}
    >
      {children}
    </span>
  );
}

export function SectionTitle({ children, className, style }: CommonProps) {
  return (
    <h2 className={cx("font-kalameh ui-title", className)} style={style}>
      {children}
    </h2>
  );
}

export function SectionBody({ children, className, style }: CommonProps) {
  return (
    <p className={cx("font-kalameh ui-body", className)} style={style}>
      {children}
    </p>
  );
}

export function SurfaceCard({ children, className, style, ...rest }: CommonProps & HTMLAttributes<HTMLDivElement>) {
  return (
    <Card
      className={cx(className)}
      style={{
        ...style,
      }}
      {...rest}
    >
      {children}
    </Card>
  );
}

export function IconBadge({ children, className, style }: CommonProps) {
  return (
    <div
      className={cx("ui-icon-badge", className)}
      style={{
        background: undefined,
        border: "1px solid rgba(148, 183, 255, 0.6)",
        boxShadow: "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function PillBadge({ children, className, style }: CommonProps) {
  return (
    <Badge
      className={cx("ui-badge", className)}
      style={{
        background: "rgba(58, 95, 186, 0.14)",
        border: "1px solid rgba(158, 188, 255, 0.34)",
        ...style,
      }}
    >
      {children}
    </Badge>
  );
}

export function PrimaryButton({ children, className, style, ...rest }: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <Button
      className={cx("ui-btn-primary", className)}
      variant="default"
      style={{
        cursor: "pointer",
        ...style,
      }}
      {...rest}
    >
      <span className="ui-btn-inner">{children}</span>
    </Button>
  );
}

export function GhostButton({ children, className, style, ...rest }: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <Button
      className={cx("ui-btn-ghost", className)}
      variant="ghost"
      style={{
        background: "rgba(158, 189, 255, 0.08)",
        border: "1px solid rgba(198, 217, 255, 0.35)",
        cursor: "pointer",
        ...style,
      }}
      {...rest}
    >
      {children}
    </Button>
  );
}
