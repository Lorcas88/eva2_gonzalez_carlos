import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // server: {
  //   host: true, // Permite exponer el servidor a la red
  //   allowedHosts: ["v520of-ip-190-114-33-143.tunnelmole.net"],
  // },
});
