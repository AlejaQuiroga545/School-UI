import type { Config } from "jest";

const config: Config = {
  testEnvironment: "jsdom", // simula el navegador
  setupFilesAfterEnv: ["<rootDir>/setupTests.ts"],
  moduleFileExtensions: ["ts", "tsx", "js"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1", // permite usar rutas absolutas como "@/app/..."
  },
  testMatch: [
    "**/__tests__/**/*.test.ts?(x)",
    "**/__tests__/**/*.int.test.ts?(x)"
  ],
  transform: {
    "^.+\\.(t|j)sx?$": ["ts-jest", { tsconfig: "tsconfig.json" }],
  },
};

export default config;