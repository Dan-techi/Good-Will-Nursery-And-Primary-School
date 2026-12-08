import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

if (process.platform === "win32" && !process.env.BROWSER) {
  process.env.BROWSER = "Microsoft Edge";
}

export default defineConfig({
  plugins: [react()],
  server: {
    open: true,
  },
});
