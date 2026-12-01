import React from "react";
import { Lock, Check, X, Sparkles, ArrowRight } from "lucide-react";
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

export const Scene01Visualizer: React.FC<VisualizerProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const types = [
    { name: "str", syntax: '"hello"', role: "Ordered Text (Immutable)", color: COLORS.cyan },
    { name: "list", syntax: "[10, 20]", role: "Ordered & Changeable", color: COLORS.emerald },
    { name: "dict", syntax: '{"k": "v"}', role: "Labeled Key-Value", color: COLORS.amber },
    { name: "tuple", syntax: "(26, 75)", role: "Locked & Hashable", color: COLORS.violet },
    { name: "set", syntax: "{1, 2, 3}", role: "Unique, No Duplicates", color: COLORS.coral },
  ];

  const projectSpring = spring({
    frame: frame - 180,
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  return (
    <CardShell title="5 Core Data Structures" subtitle="Classes 23–27 Roadmap">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {types.map((t, idx) => {
          const s = spring({
            frame: frame - (16 + idx * 20),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          return (
            <div
              key={t.name}
              style={{
                backgroundColor: COLORS.bgDarker,
                border: `1px solid ${t.color}55`,
                borderRadius: 12,
                padding: "12px 14px",
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [14, 0])}px)`,
                gridColumn: idx === 4 ? "1 / span 2" : undefined,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: t.color }}>
                  {t.name}
                </span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.textMuted }}>
                  {t.syntax}
                </span>
              </div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 15, color: COLORS.text, marginTop: 4 }}>
                {t.role}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 14,
          display: "flex",
          gap: 12,
          opacity: projectSpring,
          transform: `translateY(${interpolate(projectSpring, [0, 1], [12, 0])}px)`,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: 10,
            backgroundColor: "rgba(245, 158, 11, 0.12)",
            border: `1px solid rgba(245, 158, 11, 0.35)`,
            fontFamily: FONTS.sans,
            fontSize: 15,
            fontWeight: 600,
            color: COLORS.amber,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Sparkles size={16} /> Mini-Project 1: Product Manager CLI
        </div>
        <div
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: 10,
            backgroundColor: "rgba(56, 189, 248, 0.12)",
            border: `1px solid rgba(56, 189, 248, 0.35)`,
            fontFamily: FONTS.sans,
            fontSize: 15,
            fontWeight: 600,
            color: COLORS.cyan,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Sparkles size={16} /> Mini-Project 2: Rock-Paper-Scissors
        </div>
      </div>
    </CardShell>
  );
};

export const Scene02Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = ["h", "e", "l", "l", "o"];

  const sliceActive = frame > Math.floor(durationFrames * 0.38);
  const lockActive = frame > Math.floor(durationFrames * 0.65);

  const sliceSpring = spring({
    frame: frame - Math.floor(durationFrames * 0.38),
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const lockSpring = spring({
    frame: frame - Math.floor(durationFrames * 0.65),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  return (
    <CardShell title="String Indexing & Slicing" subtitle='word = "hello"'>
      <div style={{ display: "flex", justifyContent: "center", gap: 18, padding: "14px 0" }}>
        {chars.map((ch, idx) => {
          const tileSpring = spring({
            frame: frame - (12 + idx * 10),
            fps,
            config: { damping: 16, stiffness: 120 },
          });
          const inSlice = sliceActive && idx >= 0 && idx < 4;

          return (
            <div
              key={idx}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                opacity: tileSpring,
                transform: `scale(${interpolate(tileSpring, [0, 1], [0.85, 1])})`,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: COLORS.cyan,
                  backgroundColor: "rgba(56, 189, 248, 0.14)",
                  padding: "3px 10px",
                  borderRadius: 6,
                }}
              >
                {idx}
              </span>
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 14,
                  backgroundColor: inSlice ? "rgba(16, 185, 129, 0.2)" : COLORS.bgDarker,
                  border: `2px solid ${inSlice ? COLORS.emerald : COLORS.borderBright}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.mono,
                  fontSize: 34,
                  fontWeight: 800,
                  color: COLORS.text,
                }}
              >
                {ch}
              </div>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: COLORS.amber,
                  backgroundColor: "rgba(245, 158, 11, 0.14)",
                  padding: "3px 10px",
                  borderRadius: 6,
                }}
              >
                {idx - 5}
              </span>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
        <div
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: 10,
            backgroundColor: "rgba(16, 185, 129, 0.12)",
            border: `1px solid rgba(16, 185, 129, 0.35)`,
            opacity: sliceSpring,
            fontFamily: FONTS.mono,
            fontSize: 16,
            color: COLORS.emerald,
          }}
        >
          word[0:4] → "hell" (end=4 exclusive)
        </div>
        <div
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: 10,
            backgroundColor: "rgba(244, 63, 94, 0.12)",
            border: `1px solid rgba(244, 63, 94, 0.35)`,
            opacity: lockActive ? lockSpring : 0.25,
            fontFamily: FONTS.mono,
            fontSize: 16,
            color: COLORS.coral,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Lock size={16} /> word[0] = 'x' → TypeError!
        </div>
      </div>
    </CardShell>
  );
};

export const Scene03Visualizer: React.FC<VisualizerProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const methods = [
    { call: ".upper()", result: '"PYTHON PROGRAMMING"', color: COLORS.cyan },
    { call: ".title()", result: '"Python Programming"', color: COLORS.emerald },
    { call: '"  hello  ".strip()', result: '"hello"', color: COLORS.amber },
    { call: '"12345".isdigit()', result: "True", color: COLORS.emerald },
    { call: '"Hello World".isalpha()', result: "False (has space!)", color: COLORS.coral },
  ];

  return (
    <CardShell title="String Methods Return New Copies" subtitle="dir(str) → 47 methods">
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {methods.map((m, idx) => {
          const s = spring({
            frame: frame - (20 + idx * 28),
            fps,
            config: { damping: 18, stiffness: 115 },
          });
          return (
            <div
              key={m.call}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 16px",
                borderRadius: 10,
                backgroundColor: COLORS.bgDarker,
                border: `1px solid ${COLORS.border}`,
                opacity: s,
                transform: `translateX(${interpolate(s, [0, 1], [16, 0])}px)`,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: COLORS.text }}>
                {m.call}
              </span>
              <ArrowRight size={18} color={COLORS.textMuted} />
              <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: m.color }}>
                {m.result}
              </span>
            </div>
          );
        })}
      </div>
    </CardShell>
  );
};

export const Scene04Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const word = ["m", "a", "d", "a", "m"];
  const aadhaarStart = Math.floor(durationFrames * 0.42);
  const aadhaarSpring = spring({
    frame: frame - aadhaarStart,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const checks = [
    "len(aadhaar) == 12",
    "aadhaar.isdigit() == True",
    "aadhaar[0] not in ['0', '1']",
  ];

  return (
    <CardShell title="Palindrome & Aadhaar Validator" subtitle="Class 23 Applications">
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: FONTS.sans, fontSize: 15, color: COLORS.textMuted, marginBottom: 8 }}>
          1. Palindrome Check: <span style={{ color: COLORS.emerald, fontWeight: 700 }}>word == final</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          {word.map((ch, idx) => {
            const s = spring({
              frame: frame - (20 + idx * 14),
              fps,
              config: { damping: 16, stiffness: 120 },
            });
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  padding: "10px 0",
                  borderRadius: 10,
                  backgroundColor: COLORS.bgDarker,
                  border: `1px solid ${COLORS.cyan}66`,
                  textAlign: "center",
                  opacity: s,
                }}
              >
                <div style={{ fontFamily: FONTS.mono, fontSize: 24, fontWeight: 800, color: COLORS.text }}>
                  {ch}
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.cyan }}>
                  idx {idx} ↔ {4 - idx}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          padding: "14px 16px",
          borderRadius: 12,
          backgroundColor: COLORS.bgDarker,
          border: `1px solid ${COLORS.border}`,
          opacity: aadhaarSpring,
          transform: `translateY(${interpolate(aadhaarSpring, [0, 1], [14, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontFamily: FONTS.sans, fontSize: 15, fontWeight: 700, color: COLORS.amber }}>
            2. Aadhaar Validation Rules
          </span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.text }}>
            "234567890123"
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {checks.map((rule, idx) => {
            const rs = spring({
              frame: frame - (aadhaarStart + 18 + idx * 18),
              fps,
              config: { damping: 18, stiffness: 120 },
            });
            return (
              <div
                key={rule}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  opacity: rs,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  color: COLORS.emerald,
                }}
              >
                <Check size={18} color={COLORS.emerald} />
                <span>{rule}</span>
              </div>
            );
          })}
        </div>
      </div>
    </CardShell>
  );
};

export const Scene05Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mutated = frame > Math.floor(durationFrames * 0.42);
  const appended = frame > Math.floor(durationFrames * 0.62);

  const items = mutated
    ? ["10", "20", "'hello'", "'hello'", "True"]
    : ["10", "20", "30", "'hello'", "True"];
  if (appended) {
    items.push("'WSCube'");
  }

  return (
    <CardShell title="Mutable List Train Cars" subtitle="li = [10, 20, 30, 'hello', True]">
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, padding: "12px 0" }}>
        {items.map((val, idx) => {
          const s = spring({
            frame: frame - (12 + idx * 10),
            fps,
            config: { damping: 16, stiffness: 120 },
          });
          const isChanged = (mutated && idx === 2) || (appended && idx === 5);

          return (
            <div
              key={`${idx}-${val}`}
              style={{
                minWidth: 98,
                padding: "12px 14px",
                borderRadius: 12,
                backgroundColor: isChanged ? "rgba(16, 185, 129, 0.18)" : COLORS.bgDarker,
                border: `2px solid ${isChanged ? COLORS.emerald : COLORS.borderBright}`,
                textAlign: "center",
                opacity: s,
              }}
            >
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.cyan, marginBottom: 4 }}>
                [{idx}]
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: COLORS.text }}>
                {val}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
        <div
          style={{
            flex: 1,
            padding: "8px 12px",
            borderRadius: 8,
            backgroundColor: "rgba(56, 189, 248, 0.12)",
            fontFamily: FONTS.mono,
            fontSize: 15,
            color: COLORS.cyan,
          }}
        >
          {mutated ? "✓ li[2] = 'hello' (Mutated!)" : "li[2] == 30"}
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
          {appended ? "✓ li.append('WSCube') added!" : "Waiting for .append()..."}
        </div>
      </div>
    </CardShell>
  );
};

export const Scene06Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const nums = [1, 2, 3, 87, 353, 200];

  const stepIndex = Math.min(
    nums.length - 1,
    Math.floor(
      interpolate(frame, [30, Math.floor(durationFrames * 0.72)], [0, nums.length - 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    )
  );

  // Compute max_num and second_max up to stepIndex
  let maxNum = nums[0];
  let secondMax = nums[0];
  for (let i = 0; i <= stepIndex; i++) {
    const v = nums[i];
    if (v > maxNum) {
      secondMax = maxNum;
      maxNum = v;
    } else if (v < maxNum && v > secondMax) {
      secondMax = v;
    }
  }

  return (
    <CardShell title="Second Maximum Tracker" subtitle="if + elif Logic">
      <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
        {nums.map((n, idx) => {
          const isCurrent = idx === stepIndex;
          const isVisited = idx < stepIndex;
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                padding: "14px 8px",
                borderRadius: 12,
                backgroundColor: isCurrent
                  ? "rgba(56, 189, 248, 0.22)"
                  : isVisited
                    ? "rgba(16, 185, 129, 0.1)"
                    : COLORS.bgDarker,
                border: `2px solid ${isCurrent ? COLORS.cyan : COLORS.border}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: COLORS.text }}>
                {n}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 14 }}>
        <div
          style={{
            flex: 1,
            padding: "14px 18px",
            borderRadius: 12,
            backgroundColor: "rgba(16, 185, 129, 0.14)",
            border: `1px solid ${COLORS.emerald}66`,
          }}
        >
          <div style={{ fontFamily: FONTS.sans, fontSize: 14, color: COLORS.emerald, fontWeight: 700 }}>
            max_num
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 30, fontWeight: 800, color: COLORS.text }}>
            {maxNum}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            padding: "14px 18px",
            borderRadius: 12,
            backgroundColor: "rgba(245, 158, 11, 0.14)",
            border: `1px solid ${COLORS.amber}66`,
          }}
        >
          <div style={{ fontFamily: FONTS.sans, fontSize: 14, color: COLORS.amber, fontWeight: 700 }}>
            second_max
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 30, fontWeight: 800, color: COLORS.text }}>
            {secondMax}
          </div>
        </div>
      </div>

      {stepIndex === 5 && (
        <div
          style={{
            marginTop: 12,
            padding: "10px 14px",
            borderRadius: 10,
            backgroundColor: "rgba(56, 189, 248, 0.14)",
            fontFamily: FONTS.mono,
            fontSize: 15,
            color: COLORS.cyan,
          }}
        >
          elif 200 &lt; 353 and 200 &gt; 87 → second_max becomes 200!
        </div>
      )}
    </CardShell>
  );
};

export const Scene07Visualizer: React.FC<VisualizerProps> = ({ durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stages = [
    { op: "Start", list: "[10, 20, 30]" },
    { op: ".extend([40, 50])", list: "[10, 20, 30, 40, 50]" },
    { op: ".insert(1, 15)", list: "[10, 15, 20, 30, 40, 50]" },
    { op: ".remove(15)", list: "[10, 20, 30, 40, 50]" },
    { op: ".pop(1) → 20", list: "[10, 30, 40, 50]" },
  ];

  const aggSpring = spring({
    frame: frame - Math.floor(durationFrames * 0.55),
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  return (
    <CardShell title="List Methods & Aggregation" subtitle="In-place Mutation">
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {stages.map((st, idx) => {
          const s = spring({
            frame: frame - (16 + idx * 32),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          return (
            <div
              key={st.op}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "9px 14px",
                borderRadius: 10,
                backgroundColor: COLORS.bgDarker,
                border: `1px solid ${COLORS.border}`,
                opacity: s,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.amber, fontWeight: 700 }}>
                {st.op}
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 17, color: COLORS.text }}>
                {st.list}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 14,
          display: "flex",
          gap: 10,
          opacity: aggSpring,
        }}
      >
        {[
          { label: "sum(li)", val: "130" },
          { label: "min(li)", val: "10" },
          { label: "max(li)", val: "50" },
        ].map((agg) => (
          <div
            key={agg.label}
            style={{
              flex: 1,
              padding: "10px 12px",
              borderRadius: 10,
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: `1px solid rgba(16, 185, 129, 0.35)`,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.emerald }}>{agg.label}</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: COLORS.text }}>
              {agg.val}
            </div>
          </div>
        ))}
      </div>
    </CardShell>
  );
};

export const Scene08Visualizer: React.FC<VisualizerProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const quizzes = [
    { q: "Q1: x.upper() (no assign)", ans: "'hello' (immutable)", ok: true },
    { q: "Q2: for v in x: x.append(v)", ans: "Infinite Loop!", ok: false },
    { q: "Q3: while False:", ans: "Runs 0 times", ok: true },
    { q: "Q4: while ... else:", ans: "Runs on normal exit", ok: true },
    { q: "Q5: while i in x:", ans: "NameError if i unset", ok: false },
    { q: "Q6: s = s[1:] in while", ans: "Terminates → 'b'", ok: true },
  ];

  return (
    <CardShell title="6 Loop Output Prediction Quizzes" subtitle="Class 25 Interview Traps">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {quizzes.map((item, idx) => {
          const s = spring({
            frame: frame - (20 + idx * 35),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          return (
            <div
              key={item.q}
              style={{
                padding: "12px 14px",
                borderRadius: 12,
                backgroundColor: COLORS.bgDarker,
                border: `1px solid ${item.ok ? COLORS.cyan : COLORS.coral}55`,
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [10, 0])}px)`,
              }}
            >
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: COLORS.text, fontWeight: 600 }}>
                {item.q}
              </div>
              <div
                style={{
                  marginTop: 6,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: FONTS.sans,
                  fontSize: 15,
                  fontWeight: 700,
                  color: item.ok ? COLORS.emerald : COLORS.coral,
                }}
              >
                {item.ok ? <Check size={15} /> : <X size={15} />}
                <span>{item.ans}</span>
              </div>
            </div>
          );
        })}
      </div>
    </CardShell>
  );
};
