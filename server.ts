import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { connectDB } from "./server/config/db.js";
import donorRoutes from "./server/routes/donorRoutes.js";

dotenv.config();

async function startServer() {
  const app = express();
const PORT = Number(process.env.PORT) || 3000;
  // Connect Database (MongoDB)
  await connectDB();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // API Routes
  app.use("/api/donors", donorRoutes);

  // Serve Frontend Assets
  if (process.env.NODE_ENV !== "production") {
    // Development Mode: Use Vite dev middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode: Serve static build files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`📡 Server running on http://localhost:${PORT}`);
  });
}

startServer();
