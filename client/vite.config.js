import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { seoBuildPlugin } from "./scripts/seoBuildPlugin.js";

export default defineConfig({
  plugins: [react(), seoBuildPlugin()]
});
