import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import process from "node:process";
import {fileURLToPath} from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
    plugins: [react()],
    server: {
        host: "0.0.0.0",
        port: 5173,
        cors: true,
        proxy: {
            "/api": {
                target: process.env.VITE_BACKEND_TARGET || "http://localhost:8080",
                changeOrigin: true,
                secure: false
            },
            "/socket.io": {
                target: process.env.VITE_SOCKET_TARGET || "http://localhost:9092",
                ws: true,
                changeOrigin: true
            }
        }
    },
    resolve: {
        alias: {
            "@assets": path.resolve(__dirname, "./src/assets"),
            "@configs": path.resolve(__dirname, "./src/configs"),
            "@constants": path.resolve(__dirname, "./src/constants"),
            "@hooks": path.resolve(__dirname, "./src/hooks"),
            "@layouts": path.resolve(__dirname, "./src/layouts"),
            "@pages": path.resolve(__dirname, "./src/pages"),
            "@services": path.resolve(__dirname, "./src/services"),
            "@stores": path.resolve(__dirname, "./src/stores"),
            "@routes": path.resolve(__dirname, "./src/routes"),
            "@themes": path.resolve(__dirname, "./src/theme"),
            "@ui": path.resolve(__dirname, "./src/ui"),
            "@utils": path.resolve(__dirname, "./src/utils")
        }
    }
});