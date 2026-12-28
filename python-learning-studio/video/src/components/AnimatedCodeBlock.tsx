import React from "react";
import { Code2 } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";

interface AnimatedCodeBlockProps {
  code: string;
  durationFrames: number;
  filename?: string;
}

const KEYWORDS = new Set([
  "for",
  "in",
  "if",
  "elif",
  "else",
  "while",
  "import",
  "from",
  "as",
  "and",
  "or",
  "not",
  "True",
  "False",
  "None",
  "pass",
  "break",
  "continue",
  "def",
  "return",
]);

const BUILTINS = new Set([
  "print",
  "len",
  "range",
  "type",
  "sum",
  "min",
  "max",
  "round",
  "set",
  "list",
  "dict",
  "tuple",
  "str",
  "int",
  "repr",
  "dir",
  "input",
]);

interface Token {
  text: string;
  color: string;
}

function tokenizePythonLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    // Comment
    if (line[i] === "#") {
      tokens.push({ text: line.slice(i), color: COLORS.codeComment });
      break;
    }

    // f-string prefix or string literal
    if (
      (line[i] === "f" && (line[i + 1] === '"' || line[i + 1] === "'")) ||
      line[i] === '"' ||
      line[i] === "'"
    ) {
      let start = i;
      if (line[i] === "f") {
        i++;
      }
      const quote = line[i];
      i++;
      while (i < line.length && line[i] !== quote) {
        if (line[i] === "\\" && i + 1 < line.length) {
          i += 2;
        } else {
          i++;
        }
      }
      if (i < line.length) i++;
      tokens.push({ text: line.slice(start, i), color: COLORS.codeString });
      continue;
    }

    // Numbers
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
      const start = i;
      while (i < line.length && /[0-9.]/.test(line[i])) {
        i++;
      }
      tokens.push({ text: line.slice(start, i), color: COLORS.codeNumber });
      continue;
    }

    // Identifiers / keywords / builtins
    if (/[A-Za-z_]/.test(line[i])) {
      const start = i;
      while (i < line.length && /[A-Za-z0-9_]/.test(line[i])) {
        i++;
      }
      const word = line.slice(start, i);
      if (KEYWORDS.has(word)) {
        tokens.push({ text: word, color: COLORS.codeKeyword });
      } else if (BUILTINS.has(word)) {
        tokens.push({ text: word, color: COLORS.codeBuiltin });
      } else {
        tokens.push({ text: word, color: COLORS.text });
      }
      continue;
    }

    // Default punctuation / whitespace
    const start = i;
    i++;
    tokens.push({ text: line.slice(start, i), color: "#CBD5E1" });
  }

  return tokens;
}

export const AnimatedCodeBlock: React.FC<AnimatedCodeBlockProps> = ({
  code,
  durationFrames,
  filename = "main.py",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = code.split("\n");
  const enter = spring({
    frame: frame - 6,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  // Progressive active line highlight across the first ~65% of the scene
  const scanEnd = Math.floor(durationFrames * 0.68);
  const scanStart = 20;
  const activeLineFloat = interpolate(
    frame,
    [scanStart, Math.max(scanStart + 1, scanEnd)],
    [0, lines.length - 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const activeLine = Math.round(activeLineFloat);

  const maxLineLen = Math.max(...lines.map((l) => l.length), 0);
  const byLines = lines.length > 9 ? 21 : lines.length > 7 ? 23 : 25;
  const byWidth = maxLineLen > 64 ? 17 : maxLineLen > 54 ? 19 : maxLineLen > 46 ? 21 : 25;
  const fontSize = Math.min(byLines, byWidth);

  return (
    <div
      style={{
        backgroundColor: COLORS.surface,
        border: `1px solid ${COLORS.borderBright}`,
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: "0 18px 40px rgba(0, 0, 0, 0.38)",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px)`,
      }}
    >
      {/* Window Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          backgroundColor: "rgba(15, 23, 42, 0.75)",
          borderBottom: `1px solid ${COLORS.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF4444" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10B981" }} />
          <span
            style={{
              marginLeft: 10,
              fontFamily: FONTS.mono,
              fontSize: 16,
              color: COLORS.textMuted,
              fontWeight: 600,
            }}
          >
            {filename}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Code2 size={18} color={COLORS.cyan} />
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 14,
              fontWeight: 700,
              color: COLORS.cyan,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Python 3 Verified
          </span>
        </div>
      </div>

      {/* Code Lines */}
      <div style={{ padding: "18px 16px" }}>
        {lines.map((line, idx) => {
          const lineReveal = spring({
            frame: frame - (10 + idx * 5),
            fps,
            config: { damping: 20, stiffness: 130 },
          });
          const isActive = idx === activeLine && frame >= scanStart;
          const tokens = tokenizePythonLine(line);

          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "4px 12px",
                borderRadius: 8,
                backgroundColor: isActive ? "rgba(56, 189, 248, 0.14)" : "transparent",
                borderLeft: isActive
                  ? `3px solid ${COLORS.cyan}`
                  : "3px solid transparent",
                opacity: lineReveal,
                transform: `translateX(${interpolate(lineReveal, [0, 1], [10, 0])}px)`,
              }}
            >
              <span
                style={{
                  width: 36,
                  flexShrink: 0,
                  fontFamily: FONTS.mono,
                  fontSize: fontSize - 3,
                  color: isActive ? COLORS.cyan : COLORS.textDim,
                  userSelect: "none",
                  textAlign: "right",
                  marginRight: 18,
                }}
              >
                {idx + 1}
              </span>
              <pre
                style={{
                  margin: 0,
                  fontFamily: FONTS.mono,
                  fontSize,
                  lineHeight: 1.52,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {tokens.length === 0 ? (
                  " "
                ) : (
                  tokens.map((tok, tIdx) => (
                    <span key={tIdx} style={{ color: tok.color }}>
                      {tok.text}
                    </span>
                  ))
                )}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
};
