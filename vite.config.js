import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

if (process.platform === "win32" && !process.env.BROWSER) {
  process.env.BROWSER = "Microsoft Edge";
}

export default defineConfig({
  base: "/Good-Will-Nursery-And-Primary-School/",
  plugins: [react()],
  server: {
    open: true,
  },
});
