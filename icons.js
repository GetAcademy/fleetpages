const icons = {
  "waves": "<path d=\"M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 15c3-4 5 4 8 0s5 4 8 0 4 0 4 0\"/>",
  "ship": "<path d=\"M12 4v4M7 13V8h10v5M12 11l9 4-3 5H6l-3-5 9-4zM2 22h20\"/>",
  "search": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/>",
  "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18Z\"/>",
  "database": "<ellipse cx=\"12\" cy=\"5.5\" rx=\"8\" ry=\"3.5\"/><path d=\"M4 6v12c0 5 16 5 16 0V6M4 12c0 5 16 5 16 0\"/>",
  "plus": "<path d=\"M12 5v14M5 12h14\"/>",
  "external-link": "<path d=\"M13 4h7v7M20 4l-9 9M11 5H5v15h14v-6\"/>",
  "arrow-right": "<path d=\"M4 12h15m-6-6 6 6-6 6\"/>",
  "check-circle": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12 3 3 5-6\"/>",
  "copy": "<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2\"/>",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v6M12 7h.01\"/>",
  "lock": "<rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3M12 14v3\"/>",
  "monitor": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M12 17v4m-5 0h10\"/>",
  "refresh-cw": "<path d=\"M20 7v5h-5M4 17v-5h5M4 12a8 8 0 0 1 14-5l2 5M20 12a8 8 0 0 1-14 5l-2-5\"/>",
  "smartphone": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>"
};
const ico = n => `
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        ${icons[n] || ""}
    </svg>
`;
