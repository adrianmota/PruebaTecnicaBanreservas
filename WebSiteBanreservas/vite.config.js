import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/",
  plugins: [react(), tsconfigPaths()],
  resolve: {
    extensions: [".js", ".ts", ".tsx", ".jsx", ".mjs"],
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
                 @import "/src/scss/config/variables.scss";
                `,
      },
      less: {
        modifyVars: {
          "primary-color": "#0050dd",
        },
        javascriptEnabled: true,
      },
    },
  },
});
