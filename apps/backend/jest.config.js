module.exports = {
  preset: "ts-jest/presets/default-esm",
  testEnvironment: "node",
  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        useESM: true,
        tsconfig: "tsconfig.json", // Your ts-jest config moves here
      },
    ],
  },
  transformIgnorePatterns: [
    "/node_modules/(?!uuid)/", // Keep for uuid transpilation
  ],
  extensionsToTreatAsEsm: [".ts"], // As fixed previously
};
