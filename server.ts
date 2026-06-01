import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Airtable from "airtable";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, company, project, message } = req.body;
      
      const token = process.env.AIRTABLE_ACCESS_TOKEN;
      const baseId = process.env.AIRTABLE_BASE_ID;
      const tableName = process.env.AIRTABLE_TABLE_NAME || 'Contacts';

      if (!token || !baseId) {
        console.error("Missing Airtable configuration");
        return res.status(500).json({ error: "Configuration Airtable manquante." });
      }

      const base = new Airtable({ apiKey: token }).base(baseId);
      
      await base(tableName).create([
        {
          fields: {
            "Nom": name,
            "Email": email,
            "Téléphone": phone || "",
            "Entreprise": company || "",
            "Projet": project,
            "Message": message,
            "Date": new Date().toISOString().split('T')[0]
          }
        }
      ]);

      res.json({ success: true });
    } catch (error) {
      console.error("Airtable error:", error);
      res.status(500).json({ error: "Erreur lors de l'envoi à Airtable." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
