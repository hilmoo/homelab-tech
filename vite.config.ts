import react from "@vitejs/plugin-react";
import Icons from "unplugin-icons/vite";
import { defineConfig } from "vite";

import { yearsPlugin } from "./build/years-plugin.ts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [yearsPlugin(), react(), Icons({ compiler: "jsx", jsx: "react" })],
  resolve: { tsconfigPaths: true },
});
