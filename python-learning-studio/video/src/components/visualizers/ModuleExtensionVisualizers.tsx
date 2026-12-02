import React from "react";
import { Award, Box, FileJson, ShieldAlert, Sparkles } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../theme";

interface VisualizerProps {
  durationFrames: number;
}

const CardShell: React.FC<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, children }) => (
  <div
    style={{
      backgroundColor: COLORS.surface,
      border: `1px solid ${COLORS.borderBright}`,
      borderRadius: 18,
      padding: "20px 24px",
      boxShadow: "0 16px 36px rgba(0, 0, 0, 0.35)",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 16,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: 18,
          fontWeight: 700,
          color: COLORS.cyan,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        {title}
      </span>
      {subtitle && (
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 14,
            color: COLORS.textMuted,
          }}
        >
          {subtitle}
        </span>
      )}
    </div>
    {children}
  </div>
);

/**
 * Scene 15: Functions & 5 Argument Types
 */
export const Scene15Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { name: "Positional", syntax: "fn('Adnan', 'a@gmail.com')", color: COLORS.cyan },
    { name: "Default", syntax: "gmail='Not found'", color: COLORS.emerald },
    { name: "Keyword", syntax: "gmail='m@...', name='Mohit'", color: COLORS.amber },
    { name: "*args", syntax: "(10, 20, ...) -> tuple", color: COLORS.violet },
    { name: "**kwargs", syntax: "{'role': 'admin'} -> dict", color: COLORS.coral },
  ];

  const activeIdx = Math.min(
    items.length - 1,
    Math.floor(interpolate(frame, [20, Math.max(80, durationFrames - 40)], [0, items.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }))
  );

  return (
    <CardShell title="5 Function Argument Types" subtitle="def fn(...) -> tuple / dict">
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((item, idx) => {
          const isActive = idx <= activeIdx;
          const scale = spring({
            frame: Math.max(0, frame - idx * 14),
            fps,
            config: { damping: 14, stiffness: 120 },
          });
          return (
            <div
              key={item.name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 14px",
                borderRadius: 12,
                backgroundColor: isActive ? COLORS.surfaceLight : COLORS.bgDarker,
                border: `1.5px solid ${idx === activeIdx ? item.color : COLORS.border}`,
                transform: `scale(${0.92 + 0.08 * scale})`,
                opacity: isActive ? 1 : 0.45,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 16,
                  fontWeight: 700,
                  color: item.color,
                }}
              >
                {idx + 1}. {item.name}
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: COLORS.text,
                }}
              >
                {item.syntax}
              </span>
            </div>
          );
        })}
      </div>
    </CardShell>
  );
};

/**
 * Scene 16: Advanced Functions (lambda, map, filter, zip)
 */
export const Scene16Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const phase = interpolate(frame, [0, Math.max(60, durationFrames)], [0, 3], {
    extrapolateRight: "clamp",
  });

  const rows = [
    {
      badge: "lambda",
      input: "x=10, y=20",
      op: "x + y",
      output: "30",
      color: COLORS.violet,
    },
    {
      badge: "map()",
      input: "[1, 2, 3, 4, 5]",
      op: "n * 2",
      output: "[2, 4, 6, 8, 10]",
      color: COLORS.cyan,
    },
    {
      badge: "filter()",
      input: "[1, 2, 3, 4, 5]",
      op: "n % 2 == 0",
      output: "[2, 4]",
      color: COLORS.emerald,
    },
    {
      badge: "zip()",
      input: "['Aman','Mohit'] + [85,92]",
      op: "pair",
      output: "[('Aman',85), ('Mohit',92)]",
      color: COLORS.amber,
    },
  ];

  return (
    <CardShell title="Functional Pipeline" subtitle="wrap in list(...)">
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {rows.map((row, idx) => {
          const highlight = Math.floor(phase) === idx;
          return (
            <div
              key={row.badge}
              style={{
                display: "grid",
                gridTemplateColumns: "95px 1fr 24px 1fr",
                alignItems: "center",
                gap: 8,
                padding: "10px 12px",
                borderRadius: 12,
                backgroundColor: highlight ? COLORS.surfaceLight : COLORS.bgDarker,
                border: `1.5px solid ${highlight ? row.color : COLORS.border}`,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: row.color,
                }}
              >
                {row.badge}
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.textMuted }}>
                {row.input}
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: row.color }}>→</span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.text }}>
                {row.output}
              </span>
            </div>
          );
        })}
      </div>
    </CardShell>
  );
};

/**
 * Scene 17: Exception Handling & File/JSON Handling
 */
export const Scene17Visualizer: React.FC<VisualizerProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });

  const modes = [
    { mode: "'w'", label: "Write", desc: "Creates or overwrites file", color: COLORS.coral },
    { mode: "'a'", label: "Append", desc: "Adds to end of file", color: COLORS.amber },
    { mode: "'r'", label: "Read", desc: "Reads file (try/except)", color: COLORS.emerald },
  ];

  return (
    <CardShell title="try / except & File Modes" subtitle="open() & json.dump/load">
      <div style={{ display: "flex", flexDirection: "column", gap: 14, transform: `scale(${0.96 + 0.04 * pop})` }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 14px",
            borderRadius: 12,
            backgroundColor: "rgba(244, 63, 94, 0.1)",
            border: `1px solid ${COLORS.coral}`,
          }}
        >
          <ShieldAlert size={22} color={COLORS.coral} />
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.text }}>
            try → ValueError / ZeroDivisionError → except (No Crash!)
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {modes.map((m) => (
            <div
              key={m.mode}
              style={{
                padding: "12px",
                borderRadius: 12,
                backgroundColor: COLORS.bgDarker,
                border: `1.5px solid ${m.color}`,
              }}
            >
              <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: m.color }}>
                {m.mode} {m.label}
              </div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>
                {m.desc}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 14px",
            borderRadius: 12,
            backgroundColor: COLORS.bgDarker,
            border: `1px solid ${COLORS.cyan}`,
            fontFamily: FONTS.mono,
            fontSize: 14,
            color: COLORS.cyan,
          }}
        >
          <FileJson size={20} color={COLORS.cyan} />
          <span>json.dump(data, f, indent=4) ⇄ json.load(f)</span>
        </div>
      </div>
    </CardShell>
  );
};

/**
 * Scene 18: Persistent JSON & OOPs Fundamentals
 */
export const Scene18Visualizer: React.FC<VisualizerProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = spring({ frame: frame % 60, fps, config: { damping: 12 } });

  return (
    <CardShell title="OOPs Blueprint & Object" subtitle="class Car -> obj = Car()">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div
          style={{
            padding: "14px",
            borderRadius: 12,
            backgroundColor: COLORS.bgDarker,
            border: `1.5px solid ${COLORS.violet}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.violet, fontWeight: 700, fontFamily: FONTS.sans, marginBottom: 8 }}>
            <Box size={18} />
            <span>Class Blueprint (Car)</span>
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.text, lineHeight: 1.6 }}>
            <div>• Attribute: name = "Swift"</div>
            <div>• Method: greet(self)</div>
            <div>• Method: show(self)</div>
          </div>
        </div>

        <div
          style={{
            padding: "14px",
            borderRadius: 12,
            backgroundColor: COLORS.surfaceLight,
            border: `1.5px solid ${COLORS.emerald}`,
            transform: `scale(${0.97 + 0.03 * pulse})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.emerald, fontWeight: 700, fontFamily: FONTS.sans, marginBottom: 8 }}>
            <Sparkles size={18} />
            <span>Object Instance (obj)</span>
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.text, lineHeight: 1.6 }}>
            <div>obj.name → "Swift"</div>
            <div>self → refers to obj</div>
            <div>obj.show() → runs greet()</div>
          </div>
        </div>
      </div>
    </CardShell>
  );
};

/**
 * Scene 19: 8-Class Mastery Recap
 */
export const Scene19Visualizer: React.FC<VisualizerProps> = () => {
  const classes = [
    { label: "23 Nov", topic: "Strings & Validation", color: COLORS.cyan },
    { label: "24 Nov", topic: "Lists & Logic", color: COLORS.emerald },
    { label: "25 Nov", topic: "Methods & Dicts", color: COLORS.amber },
    { label: "26 Nov", topic: "Tuples, Sets & CLI", color: COLORS.violet },
    { label: "27 Nov", topic: "Modules & RPS", color: COLORS.coral },
    { label: "28 Nov", topic: "Functions & Lambdas", color: COLORS.cyan },
    { label: "30 Nov", topic: "try/except & JSON", color: COLORS.emerald },
    { label: "01 Dec", topic: "JSON App & OOPs", color: COLORS.amber },
  ];

  return (
    <CardShell title="Module 13 Complete (8 Classes)" subtitle="23 Nov – 01 Dec 2026">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {classes.map((c) => (
          <div
            key={c.label}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 12px",
              borderRadius: 10,
              backgroundColor: COLORS.bgDarker,
              border: `1px solid ${c.color}`,
            }}
          >
            <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: c.color }}>
              {c.label}
            </span>
            <span style={{ fontFamily: FONTS.sans, fontSize: 13, color: COLORS.text }}>
              {c.topic}
            </span>
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          color: COLORS.emerald,
          fontFamily: FONTS.sans,
          fontSize: 15,
          fontWeight: 700,
        }}
      >
        <Award size={18} />
        <span>All 8 Classes Mastered!</span>
      </div>
    </CardShell>
  );
};
