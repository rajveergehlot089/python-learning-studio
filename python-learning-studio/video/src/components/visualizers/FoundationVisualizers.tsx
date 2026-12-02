import React from "react";
import { CheckCircle2, Code2, GitBranch, Repeat, Terminal } from "lucide-react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";

interface Props {
  durationFrames: number;
}

const Shell: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children,
}) => (
  <div
    style={{
      backgroundColor: COLORS.surface,
      border: `1px solid ${COLORS.borderBright}`,
      borderRadius: 18,
      padding: "20px 24px",
      boxShadow: "0 16px 36px rgba(0, 0, 0, 0.35)",
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
      <span style={{ fontFamily: FONTS.sans, fontSize: 18, fontWeight: 700, color: COLORS.cyan }}>
        {title}
      </span>
      <span style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.textMuted }}>
        {subtitle}
      </span>
    </div>
    {children}
  </div>
);

export const Foundation16Visualizer: React.FC<Props> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });
  const items = [
    { label: "int / float", ex: "24, 3.14", color: COLORS.amber },
    { label: "str", ex: "'hi', \"hi\", '''multi'''", color: COLORS.emerald },
    { label: "bool", ex: "True (1), False (0)", color: COLORS.cyan },
    { label: "input()", ex: "Always returns str -> int(input())", color: COLORS.violet },
  ];
  return (
    <Shell title="Core Data Types & input()" subtitle="Class 16-Nov-2026">
      <div style={{ display: "flex", flexDirection: "column", gap: 10, transform: `scale(${0.96 + 0.04 * pop})` }}>
        {items.map((it) => (
          <div
            key={it.label}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px 14px",
              borderRadius: 10,
              backgroundColor: COLORS.bgDarker,
              border: `1px solid ${it.color}`,
            }}
          >
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: it.color }}>
              {it.label}
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.text }}>{it.ex}</span>
          </div>
        ))}
      </div>
    </Shell>
  );
};

export const Foundation17Visualizer: React.FC<Props> = () => {
  const ops = [
    { group: "Arithmetic", detail: "+ - * / // % **", color: COLORS.cyan },
    { group: "Assignment", detail: "= += -= *= //= %= **=", color: COLORS.amber },
    { group: "Relational", detail: "== != > < (str uses ASCII ord)", color: COLORS.emerald },
    { group: "Logical", detail: "and  |  or  |  not", color: COLORS.violet },
    { group: "Membership", detail: "in  |  not in (case-sensitive)", color: COLORS.coral },
  ];
  return (
    <Shell title="5 Operator Families" subtitle="Class 17-Nov-2026">
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {ops.map((op) => (
          <div
            key={op.group}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "9px 14px",
              borderRadius: 10,
              backgroundColor: COLORS.bgDarker,
              border: `1px solid ${op.color}`,
            }}
          >
            <span style={{ fontFamily: FONTS.sans, fontSize: 15, fontWeight: 700, color: op.color }}>
              {op.group}
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.text }}>{op.detail}</span>
          </div>
        ))}
      </div>
    </Shell>
  );
};

export const Foundation18Visualizer: React.FC<Props> = () => (
  <Shell title="Conditional Flow (if / elif / else)" subtitle="Class 18-Nov-2026">
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, color: COLORS.cyan, fontFamily: FONTS.mono, fontSize: 14 }}>
        <GitBranch size={18} />
        <span>temp &gt;= 45 → Hot | temp &gt;= 25 → Moderate | else → Cold</span>
      </div>
      <div style={{ padding: 12, borderRadius: 10, backgroundColor: COLORS.bgDarker, border: `1px solid ${COLORS.emerald}`, fontFamily: FONTS.mono, fontSize: 13, color: COLORS.text }}>
        • Colon (:) + consistent indentation defines blocks{"\n"}
        • pass = empty block placeholder (not continue)
      </div>
    </div>
  </Shell>
);

export const Foundation19Visualizer: React.FC<Props> = () => (
  <Shell title="Loops, break/continue & loop...else" subtitle="Class 19-Nov-2026">
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, color: COLORS.amber, fontFamily: FONTS.mono, fontSize: 14 }}>
        <Repeat size={18} />
        <span>for i in range(start, stop, step) | while cond:</span>
      </div>
      <div style={{ padding: 12, borderRadius: 10, backgroundColor: COLORS.bgDarker, border: `1px solid ${COLORS.violet}`, fontFamily: FONTS.mono, fontSize: 13, color: COLORS.text }}>
        <div>• break exits loop; continue skips iteration</div>
        <div>• loop...else runs ONLY if no break occurred</div>
      </div>
    </div>
  </Shell>
);

export const Foundation20Visualizer: React.FC<Props> = () => (
  <Shell title="Nested Loops & Star Patterns" subtitle="Class 20-Nov-2026">
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <div style={{ padding: 12, borderRadius: 10, backgroundColor: COLORS.bgDarker, border: `1px solid ${COLORS.cyan}`, fontFamily: FONTS.mono, fontSize: 14, color: COLORS.text, whiteSpace: "pre" }}>
        {"   *\n  ***\n *****\n*******"}
      </div>
      <div style={{ padding: 12, borderRadius: 10, backgroundColor: COLORS.bgDarker, border: `1px solid ${COLORS.emerald}`, fontFamily: FONTS.mono, fontSize: 14, color: COLORS.text, whiteSpace: "pre" }}>
        {"* * * *\n*     *\n*     *\n* * * *"}
      </div>
    </div>
    <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8, color: COLORS.emerald, fontFamily: FONTS.sans, fontSize: 13 }}>
      <CheckCircle2 size={16} />
      <span>Outer loop = rows, inner loop = columns, print(..., end=" ")</span>
    </div>
  </Shell>
);
