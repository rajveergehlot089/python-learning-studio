export const COLORS = {
  bg: "#0F172A",
  bgDarker: "#090E1A",
  surface: "#1E293B",
  surfaceLight: "#273549",
  border: "#334155",
  borderBright: "#475569",
  text: "#F8FAFC",
  textMuted: "#94A3B8",
  textDim: "#64748B",
  cyan: "#38BDF8",
  amber: "#F59E0B",
  emerald: "#10B981",
  coral: "#F43F5E",
  violet: "#A78BFA",
  codeKeyword: "#C084FC",
  codeString: "#34D399",
  codeNumber: "#FBBF24",
  codeBuiltin: "#38BDF8",
  codeComment: "#64748B",
} as const;

export const FONTS = {
  sans: "'Inter', 'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif",
  mono: "'JetBrains Mono', 'Cascadia Code', 'Consolas', 'Courier New', monospace",
} as const;

export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
} as const;
