import {defineConfig, loadEnv} from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import process from "node:process";
import {fileURLToPath} from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEV_ENV = loadEnv("development", __dirname, "VITE_");
const AI_SERVICE_TARGET = DEV_ENV.VITE_AI_SERVICE_TARGET || "http://localhost:8000";

export default defineConfig({
    plugins: [react()],
    server: {
        host: "0.0.0.0",
        port: 5173,
        cors: true,
        proxy: {
            "/api/playground": {
                target: process.env.VITE_PLAYGROUND_TARGET || "http://127.0.0.1:18083",
                changeOrigin: true,
                ws: true,
                rewrite: (path) => path.replace(/^\/api\/playground/, "")
            },
            "/api/chat": {
                target: AI_SERVICE_TARGET,
                changeOrigin: true
            },
            "/api/conversations": {
                target: AI_SERVICE_TARGET,
                changeOrigin: true
            },
            "/api/ai/diagnose": {
                target: AI_SERVICE_TARGET,
                changeOrigin: true
            },
            "/api/ai": {
                target: AI_SERVICE_TARGET,
                changeOrigin: true,
                rewrite: (requestPath) => requestPath.replace(/^\/api\/ai/, "")
            },
            "/api": {
                target: process.env.VITE_BACKEND_TARGET || "http://localhost:8080",
                changeOrigin: true,
                secure: false
            },
            "/media": {
                target: process.env.VITE_MINIO_TARGET || "http://localhost:9000",
                changeOrigin: true,
                rewrite: (requestPath) => requestPath.replace(/^\/media/, "/seeql-public")
            },
            "/socket.io": {
                target: process.env.VITE_SOCKET_TARGET || "http://localhost:9092",
                ws: true,
                changeOrigin: true
            }
        }
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes("node_modules")) {
                        if (id.includes("monaco-editor") || id.includes("@monaco-editor")) {
                            return "monaco";
                        }
                        if (id.includes("@xyflow") || id.includes("@dagrejs") || id.includes("d3-")) {
                            return "erd";
                        }
                        if (id.includes("highlight.js") || id.includes("rehype") || id.includes("remark") || id.includes("react-markdown")) {
                            return "markdown";
                        }
                        return "vendor";
                    }
                }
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