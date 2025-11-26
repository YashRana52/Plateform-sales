import express from "express";
import "dotenv/config";
import { clerkMiddleware } from "@clerk/express";
import cors from "cors";
import { inngest, functions } from "./inngest/index.js";
import { serve } from "inngest/express";

const app = express();

//middlewares
app.use(express.json());
app.use(cors());
app.use(clerkMiddleware());

app.get("/", (req, res) => res.send("server is live"));

// Set up the "/api/inngest" (recommended) routes with the serve handler
app.use("/api/inngest", serve({ client: inngest, functions }));
const port = process.env.PORT || 3000;

app.listen(port, () => console.log(`Server is listen on port ${port}`));
