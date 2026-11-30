import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import checker from "vite-plugin-checker"; // add this
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    checker({
      vueTsc: {
        tsconfigPath: "./tsconfig.app.json",
      },
    }),
  ],
});
