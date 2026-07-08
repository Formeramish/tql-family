export const localPreview = {
  sites: [
    { name: "TQL Business Solutions", url: "http://localhost:3000", port: 3000 },
    { name: "TQL Software Solutions", url: "http://localhost:3001", port: 3001 },
    { name: "TQL Acquisition Solutions", url: "http://localhost:3002", port: 3002 },
    { name: "Mahlon Ray Miller personal site", url: "http://localhost:3003", port: 3003 },
    { name: "TQL Family umbrella site", url: "http://localhost:3004", port: 3004 },
  ],
  currentSite: "TQL Family umbrella site",
  note: "Run npm run dev to preview this site at http://localhost:3004",
} as const;