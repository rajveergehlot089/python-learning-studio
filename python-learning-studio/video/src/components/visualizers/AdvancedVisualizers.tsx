import React from "react";
import { Lock, Award, Package, Cpu, Trophy } from "lucide-react";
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

export const Scene09Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const updated = frame > Math.floor(durationFrames * 0.35);
  const added = frame > Math.floor(durationFrames * 0.5);
  const popped = frame > Math.floor(durationFrames * 0.65);

  const entries = [
    { key: '"name"', val: updated ? '"Aman"' : '"Rahul"', highlight: updated, removed: false },
    { key: '"phone"', val: "9876543210", highlight: false, removed: popped },
    { key: "True", val: '"active"', highlight: false, removed: false },
    ...(added ? [{ key: '"address"', val: '"Jaipur"', highlight: true, removed: false }] : []),
  ];

  return (
    <CardShell title="Dictionary Key-Value Lockers" subtitle="Mutable & Labeled">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {entries.map((entry, idx) => {
          const s = spring({
            frame: frame - (14 + idx * 14),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          return (
            <div
              key={entry.key}
              style={{
                padding: "12px 16px",
                borderRadius: 12,
                backgroundColor: entry.removed
                  ? "rgba(244, 63, 94, 0.12)"
                  : entry.highlight
                    ? "rgba(16, 185, 129, 0.14)"
                    : COLORS.bgDarker,
                border: `1px solid ${
                  entry.removed
                    ? COLORS.coral
                    : entry.highlight
                      ? COLORS.emerald
                      : COLORS.borderBright
                }`,
                opacity: entry.removed ? 0.45 : s,
                textDecoration: entry.removed ? "line-through" : "none",
              }}
            >
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: COLORS.amber }}>
                key: {entry.key}
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 21, fontWeight: 700, color: COLORS.text, marginTop: 4 }}>
                {entry.val}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 14,
          padding: "10px 14px",
          borderRadius: 10,
          backgroundColor: "rgba(56, 189, 248, 0.12)",
          fontFamily: FONTS.sans,
          fontSize: 15,
          color: COLORS.cyan,
        }}
      >
        Rule: <strong>List</strong> = multiple records | <strong>Dict</strong> = single entity details
      </div>
    </CardShell>
  );
};

export const Scene10Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const unpackStart = Math.floor(durationFrames * 0.4);
  const unpackSpring = spring({
    frame: frame - unpackStart,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const vars = [
    { name: "a", val: "10" },
    { name: "b", val: "20" },
    { name: "c", val: "30" },
  ];

  return (
    <CardShell title="Locked Tuple & Unpacking" subtitle="Ordered & Immutable">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 18px",
          borderRadius: 14,
          backgroundColor: COLORS.bgDarker,
          border: `2px solid ${COLORS.violet}77`,
          marginBottom: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Lock size={22} color={COLORS.violet} />
          <span style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, color: COLORS.text }}>
            packed = (10, 20, 30)
          </span>
        </div>
        <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.violet }}>
          .count() | .index() only
        </span>
      </div>

      <div style={{ display: "flex", gap: 12, opacity: unpackSpring }}>
        {vars.map((v, idx) => (
          <div
            key={v.name}
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: 12,
              backgroundColor: "rgba(167, 139, 250, 0.12)",
              border: `1px solid ${COLORS.violet}55`,
              textAlign: "center",
              transform: `translateY(${interpolate(unpackSpring, [0, 1], [12 + idx * 4, 0])}px)`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: COLORS.violet }}>{v.name}</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 26, fontWeight: 800, color: COLORS.text }}>
              {v.val}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
        <div
          style={{
            flex: 1,
            padding: "8px 12px",
            borderRadius: 8,
            backgroundColor: "rgba(244, 63, 94, 0.12)",
            fontFamily: FONTS.mono,
            fontSize: 15,
            color: COLORS.coral,
          }}
        >
          (5) → &lt;class 'int'&gt; ✗
        </div>
        <div
          style={{
            flex: 1,
            padding: "8px 12px",
            borderRadius: 8,
            backgroundColor: "rgba(16, 185, 129, 0.12)",
            fontFamily: FONTS.mono,
            fontSize: 15,
            color: COLORS.emerald,
          }}
        >
          (5,) → &lt;class 'tuple'&gt; ✓
        </div>
      </div>
    </CardShell>
  );
};

export const Scene11Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();

  const ops = [
    { op: "A | B (Union)", res: "{1, 2, 3, 4, 5, 6, 7, 8}", color: COLORS.cyan },
    { op: "A & B (Intersection)", res: "{4, 5}", color: COLORS.emerald },
    { op: "A - B (Difference)", res: "{1, 2, 3}", color: COLORS.amber },
    { op: "A ^ B (Sym Diff)", res: "{1, 2, 3, 6, 7, 8}", color: COLORS.violet },
  ];

  const activeIdx = Math.min(
    ops.length - 1,
    Math.floor((frame / Math.max(1, durationFrames)) * ops.length)
  );
  const current = ops[activeIdx];

  return (
    <CardShell title="Set Operations Venn Diagram" subtitle="Unique & Unordered">
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="290" height="170" viewBox="0 0 290 170">
          <circle
            cx="108"
            cy="85"
            r="68"
            fill={activeIdx === 0 || activeIdx === 2 || activeIdx === 3 ? "rgba(56, 189, 248, 0.25)" : "rgba(56, 189, 248, 0.1)"}
            stroke={COLORS.cyan}
            strokeWidth="2.5"
          />
          <circle
            cx="182"
            cy="85"
            r="68"
            fill={activeIdx === 0 || activeIdx === 3 ? "rgba(16, 185, 129, 0.25)" : "rgba(16, 185, 129, 0.1)"}
            stroke={COLORS.emerald}
            strokeWidth="2.5"
          />
          <text x="50" y="88" fill={COLORS.text} fontSize="16" fontFamily={FONTS.mono} fontWeight="700">
            1, 2, 3
          </text>
          <text
            x="131"
            y="90"
            fill={activeIdx === 1 ? COLORS.emerald : COLORS.amber}
            fontSize="18"
            fontFamily={FONTS.mono}
            fontWeight="800"
          >
            4,5
          </text>
          <text x="195" y="88" fill={COLORS.text} fontSize="16" fontFamily={FONTS.mono} fontWeight="700">
            6, 7, 8
          </text>
          <text x="58" y="20" fill={COLORS.cyan} fontSize="15" fontFamily={FONTS.mono} fontWeight="700">
            Set A
          </text>
          <text x="198" y="20" fill={COLORS.emerald} fontSize="15" fontFamily={FONTS.mono} fontWeight="700">
            Set B
          </text>
        </svg>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          {ops.map((item, idx) => (
            <div
              key={item.op}
              style={{
                padding: "8px 12px",
                borderRadius: 10,
                backgroundColor: idx === activeIdx ? "rgba(56, 189, 248, 0.15)" : COLORS.bgDarker,
                border: `1px solid ${idx === activeIdx ? item.color : COLORS.border}`,
              }}
            >
              <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: item.color, fontWeight: 700 }}>
                {item.op}
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: COLORS.text }}>{item.res}</div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 10,
          padding: "8px 14px",
          borderRadius: 8,
          backgroundColor: "rgba(245, 158, 11, 0.12)",
          fontFamily: FONTS.mono,
          fontSize: 15,
          color: COLORS.amber,
        }}
      >
        Active: {current.op} = {current.res} | Empty set = set() (NOT {"{}"})
      </div>
    </CardShell>
  );
};

export const Scene12Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const removedFirst = frame > Math.floor(durationFrames * 0.62);

  const products = [
    { serial: 1, index: 0, name: "Laptop", price: "Rs. 55000", removed: removedFirst },
    { serial: 2, index: 1, name: "Mouse", price: "Rs. 800", removed: false },
  ];

  return (
    <CardShell title="Product Manager: List of Dicts" subtitle="serial_number - 1">
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {products.map((p, idx) => {
          const s = spring({
            frame: frame - (16 + idx * 18),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          return (
            <div
              key={p.name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 18px",
                borderRadius: 12,
                backgroundColor: p.removed ? "rgba(244, 63, 94, 0.14)" : COLORS.bgDarker,
                border: `1px solid ${p.removed ? COLORS.coral : COLORS.borderBright}`,
                opacity: p.removed ? 0.5 : s,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Package size={22} color={p.removed ? COLORS.coral : COLORS.cyan} />
                <div>
                  <div style={{ fontFamily: FONTS.sans, fontSize: 19, fontWeight: 700, color: COLORS.text }}>
                    #{p.serial} {p.name}
                  </div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.textMuted }}>
                    List index: li[{p.index}]
                  </div>
                </div>
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: COLORS.emerald }}>
                {p.price}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 14,
          padding: "10px 14px",
          borderRadius: 10,
          backgroundColor: "rgba(16, 185, 129, 0.12)",
          fontFamily: FONTS.mono,
          fontSize: 16,
          color: COLORS.emerald,
        }}
      >
        {removedFirst
          ? "li.pop(serial_number - 1) → li.pop(1 - 1) → Removed Laptop!"
          : "User enters Serial #1 → Python removes index (1 - 1) = 0"}
      </div>
    </CardShell>
  );
};

export const Scene13Visualizer: React.FC<VisualizerProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const modules = [
    {
      name: "math",
      color: COLORS.cyan,
      items: ["ceil(4.3) → 5", "floor(4.3) → 4", "factorial(5) → 120"],
    },
    {
      name: "time",
      color: COLORS.amber,
      items: ["time.time() → epoch", "time.sleep(secs)", "strptime(date, fmt)"],
    },
    {
      name: "random",
      color: COLORS.emerald,
      items: ["randint(1, 100) [both!]", "uniform(20, 100)", "choice(['A','B','C'])"],
    },
  ];

  return (
    <CardShell title="Python Standard Library Modules" subtitle="Zero External Installs">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        {modules.map((mod, idx) => {
          const s = spring({
            frame: frame - (16 + idx * 24),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          return (
            <div
              key={mod.name}
              style={{
                padding: "14px",
                borderRadius: 12,
                backgroundColor: COLORS.bgDarker,
                border: `1px solid ${mod.color}66`,
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [14, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <Cpu size={18} color={mod.color} />
                <span style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 800, color: mod.color }}>
                  {mod.name}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {mod.items.map((fn) => (
                  <div key={fn} style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.text }}>
                    {fn}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </CardShell>
  );
};

export const Scene14Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rounds = [
    { round: 1, you: "rock", bot: "scissor", winner: "You Win!" },
    { round: 2, you: "paper", bot: "rock", winner: "You Win!" },
    { round: 3, you: "scissor", bot: "paper", winner: "You Win!" },
  ];

  const revealedRounds = rounds.filter(
    (_, idx) => frame > Math.floor(durationFrames * (0.22 + idx * 0.16))
  ).length;

  return (
    <CardShell title="3-Round Rock-Paper-Scissors" subtitle="for r in range(1, 4):">
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {rounds.map((r, idx) => {
          const s = spring({
            frame: frame - Math.floor(durationFrames * (0.2 + idx * 0.16)),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          return (
            <div
              key={r.round}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "11px 16px",
                borderRadius: 12,
                backgroundColor: COLORS.bgDarker,
                border: `1px solid ${COLORS.border}`,
                opacity: s,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.cyan, fontWeight: 700 }}>
                Round {r.round}
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.text }}>
                You: <strong>{r.you}</strong> vs Bot: <strong>{r.bot}</strong>
              </span>
              <span style={{ fontFamily: FONTS.sans, fontSize: 15, fontWeight: 700, color: COLORS.emerald }}>
                {r.winner}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 18px",
          borderRadius: 12,
          backgroundColor: "rgba(16, 185, 129, 0.14)",
          border: `1px solid rgba(16, 185, 129, 0.35)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Trophy size={20} color={COLORS.amber} />
          <span style={{ fontFamily: FONTS.sans, fontSize: 17, fontWeight: 700, color: COLORS.text }}>
            Scoreboard
          </span>
        </div>
        <span style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: COLORS.emerald }}>
          You: {revealedRounds} | Bot: 0
        </span>
      </div>
    </CardShell>
  );
};

export const Scene15Visualizer: React.FC<VisualizerProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillars = [
    { name: "str", desc: "Ordered, Immutable", color: COLORS.cyan },
    { name: "list", desc: "Ordered, Mutable", color: COLORS.emerald },
    { name: "dict", desc: "Key-Value Records", color: COLORS.amber },
    { name: "tuple", desc: "Locked, (5,)", color: COLORS.violet },
    { name: "set", desc: "Unique, set()", color: COLORS.coral },
    { name: "stdlib", desc: "math, time, random", color: COLORS.cyan },
  ];

  return (
    <CardShell title="Module 13 Mastery Checklist" subtitle="Classes 23–27 Complete">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {pillars.map((p, idx) => {
          const s = spring({
            frame: frame - (14 + idx * 14),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          return (
            <div
              key={p.name}
              style={{
                padding: "12px",
                borderRadius: 12,
                backgroundColor: COLORS.bgDarker,
                border: `1px solid ${p.color}66`,
                opacity: s,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 800, color: p.color }}>
                {p.name}
              </div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 14, color: COLORS.textMuted, marginTop: 4 }}>
                {p.desc}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 14,
          padding: "12px 16px",
          borderRadius: 12,
          backgroundColor: "rgba(245, 158, 11, 0.14)",
          border: `1px solid rgba(245, 158, 11, 0.4)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          fontFamily: FONTS.sans,
          fontSize: 17,
          fontWeight: 700,
          color: COLORS.amber,
        }}
      >
        <Award size={22} /> Ready for Chapter Quizzes &amp; Final Revision Test!
      </div>
    </CardShell>
  );
};
