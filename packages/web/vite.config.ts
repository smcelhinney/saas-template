import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { defineConfig } from "vite";

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

export default defineConfig({
  envDir: path.resolve(__dirname, "../../"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port,
    host: true,
    origin: `http://0.0.0.0:${port}`,
  },
  preview: {
    port,
  },
});
