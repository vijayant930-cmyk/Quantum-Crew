import cors from "cors";
import "dotenv/config";
import express from "express";
import session from "express-session";
import { scryptSync, timingSafeEqual } from "node:crypto";
import { promises as fs } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const dataPath = join(__dirname, "data.json");
const applicationsPath =
  process.env.APPLICATIONS_PATH?.trim() ||
  join(__dirname, "applications.json");
const adminPath = join(__dirname, "admin.html");
const adminScriptPath = join(__dirname, "admin.js");
const loginPath = join(__dirname, "login.html");
const loginScriptPath = join(__dirname, "login.js");
const faviconPath = join(rootDir, "assets", "qc-mark.svg");
const distPath = join(rootDir, "dist");
const collections = new Set(["projects", "events", "team"]);

const port = Number(process.env.PORT || 3001);
const sessionSecret = process.env.SESSION_SECRET?.trim();
const corsOrigin = process.env.CORS_ORIGIN?.trim() || "*";
const cookieSecure = process.env.COOKIE_SECURE === "true";
const cookieSameSite = process.env.COOKIE_SAMESITE?.trim() || "lax";

if (!sessionSecret) {
  throw new Error("SESSION_SECRET is required. Set it before starting the backend.");
}

let adminUsers;
try {
  adminUsers = JSON.parse(process.env.ADMIN_USERS_JSON || "[]");
} catch {
  throw new Error("ADMIN_USERS_JSON must be a valid JSON array.");
}

if (!Array.isArray(adminUsers) || adminUsers.length === 0) {
  throw new Error("ADMIN_USERS_JSON must contain at least one founding-member account.");
}

adminUsers.forEach((user) => {
  if (
    typeof user.id !== "string" ||
    typeof user.name !== "string" ||
    typeof user.passwordHash !== "string"
  ) {
    throw new Error(
      "Each ADMIN_USERS_JSON entry requires id, name and passwordHash.",
    );
  }
  if (user.email !== undefined && typeof user.email !== "string") {
    throw new Error("A member email must be a string when provided.");
  }
});

const app = express();
app.set("trust proxy", 1);
app.use(
  cors({
    origin: corsOrigin,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);
app.use(express.json({ limit: "100kb" }));
app.use(
  session({
    name: "quantum_crew_admin",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: cookieSecure,
      sameSite: cookieSameSite,
      maxAge: 8 * 60 * 60 * 1000,
    },
  }),
);

async function readData() {
  const source = await fs.readFile(dataPath, "utf8");
  return JSON.parse(source);
}

async function writeData(data) {
  const temporaryPath = `${dataPath}.tmp`;
  await fs.writeFile(temporaryPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await fs.rename(temporaryPath, dataPath);
}

async function readApplications() {
  try {
    const source = await fs.readFile(applicationsPath, "utf8");
    return JSON.parse(source);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await writeApplications([]);
    return [];
  }
}

async function writeApplications(applications) {
  const temporaryPath = `${applicationsPath}.tmp`;
  await fs.writeFile(
    temporaryPath,
    `${JSON.stringify(applications, null, 2)}\n`,
    "utf8",
  );
  await fs.rename(temporaryPath, applicationsPath);
}

function requireCollection(request, response, next) {
  if (!collections.has(request.params.collection)) {
    response.status(404).json({ error: "Unknown collection." });
    return;
  }
  next();
}

function verifyPassword(password, encodedHash) {
  const [algorithm, salt, expectedHex] = encodedHash.split("$");
  if (algorithm !== "scrypt" || !salt || !expectedHex) return false;

  try {
    const expected = Buffer.from(expectedHex, "hex");
    const actual = scryptSync(password, salt, expected.length);
    return timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function requireAdmin(request, response, next) {
  if (!request.session?.adminUser) {
    response.status(401).json({ error: "Sign in to manage content." });
    return;
  }

  next();
}

function requireAdminPage(request, response, next) {
  if (!request.session?.adminUser) {
    response.redirect("/admin/login");
    return;
  }
  next();
}

app.post("/api/auth/login", (request, response) => {
  const login = request.body?.login?.trim().toLowerCase();
  const password = request.body?.password;
  const user = adminUsers.find(
    (candidate) =>
      candidate.id.trim().toLowerCase() === login ||
      candidate.email?.trim().toLowerCase() === login,
  );

  if (
    !user ||
    typeof password !== "string" ||
    !verifyPassword(password, user.passwordHash)
  ) {
    response.status(401).json({ error: "Invalid email or password." });
    return;
  }

  request.session.regenerate((error) => {
    if (error) {
      response.status(500).json({ error: "Unable to start a session." });
      return;
    }
    request.session.adminUser = {
      id: user.id,
      name: user.name,
      email: user.email || null,
    };
    request.session.save((saveError) => {
      if (saveError) {
        response.status(500).json({ error: "Unable to start a session." });
        return;
      }
      response.json(request.session.adminUser);
    });
  });
});

app.get("/api/auth/me", (request, response) => {
  if (!request.session?.adminUser) {
    response.status(401).json({ error: "Not signed in." });
    return;
  }
  response.json(request.session.adminUser);
});

app.post("/api/auth/logout", (request, response) => {
  request.session.destroy(() => {
    response.clearCookie("quantum_crew_admin");
    response.json({ status: "signed-out" });
  });
});

function validateEntry(collection, entry) {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    return "Entry must be a JSON object.";
  }
  if (typeof entry.slug !== "string" || !entry.slug.trim()) {
    return "A slug is required.";
  }
  if (typeof entry.name !== "string" || !entry.name.trim()) {
    return "A name is required.";
  }
  if (collection === "projects" && !entry.category) {
    return "A project category is required.";
  }
  if (collection === "events" && !entry.category) {
    return "An event category is required.";
  }
  return null;
}

function validateApplication(application) {
  const requiredFields = [
    "fullName",
    "email",
    "college",
    "degree",
    "academicYear",
    "city",
    "area",
    "skills",
    "why",
    "contribute",
  ];

  if (!application || typeof application !== "object") {
    return "Application data is required.";
  }
  for (const field of requiredFields) {
    if (
      typeof application[field] !== "string" ||
      !application[field].trim()
    ) {
      return `The ${field} field is required.`;
    }
  }
  if (application.privacyConsent !== true) {
    return "Privacy consent is required.";
  }
  if (application.website) {
    return "Submission rejected.";
  }
  return null;
}

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/content/:collection", requireCollection, async (request, response) => {
  try {
    const data = await readData();
    response.json(data[request.params.collection]);
  } catch (error) {
    response.status(500).json({ error: "Unable to read content." });
  }
});

app.post("/api/applications", async (request, response) => {
  const error = validateApplication(request.body);
  if (error) {
    response.status(400).json({ error });
    return;
  }

  try {
    const applications = await readApplications();
    const application = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      submittedAt: new Date().toISOString(),
      ...request.body,
      website: undefined,
    };
    applications.push(application);
    await writeApplications(applications);
    response.status(201).json({
      status: "stored",
      id: application.id,
    });
  } catch (writeError) {
    response.status(500).json({ error: "Unable to store application." });
  }
});

app.get("/api/admin/applications", requireAdmin, async (_request, response) => {
  try {
    const applications = await readApplications();
    response.json(applications);
  } catch (readError) {
    response.status(500).json({ error: "Unable to read applications." });
  }
});

app.post(
  "/api/admin/:collection",
  requireCollection,
  requireAdmin,
  async (request, response) => {
    const { collection } = request.params;
    const error = validateEntry(collection, request.body);
    if (error) {
      response.status(400).json({ error });
      return;
    }

    try {
      const data = await readData();
      if (data[collection].some((item) => item.slug === request.body.slug)) {
        response.status(409).json({ error: "That slug already exists." });
        return;
      }
      data[collection].push(request.body);
      await writeData(data);
      response.status(201).json(request.body);
    } catch (writeError) {
      response.status(500).json({ error: "Unable to save content." });
    }
  },
);

app.put(
  "/api/admin/:collection/:slug",
  requireCollection,
  requireAdmin,
  async (request, response) => {
    const { collection, slug } = request.params;
    const error = validateEntry(collection, request.body);
    if (error) {
      response.status(400).json({ error });
      return;
    }

    try {
      const data = await readData();
      const index = data[collection].findIndex((item) => item.slug === slug);
      if (index === -1) {
        response.status(404).json({ error: "Entry not found." });
        return;
      }
      if (
        request.body.slug !== slug &&
        data[collection].some((item) => item.slug === request.body.slug)
      ) {
        response.status(409).json({ error: "That slug already exists." });
        return;
      }
      data[collection][index] = request.body;
      await writeData(data);
      response.json(request.body);
    } catch (writeError) {
      response.status(500).json({ error: "Unable to save content." });
    }
  },
);

app.delete(
  "/api/admin/:collection/:slug",
  requireCollection,
  requireAdmin,
  async (request, response) => {
    const { collection, slug } = request.params;
    try {
      const data = await readData();
      const index = data[collection].findIndex((item) => item.slug === slug);
      if (index === -1) {
        response.status(404).json({ error: "Entry not found." });
        return;
      }
      const [removed] = data[collection].splice(index, 1);
      await writeData(data);
      response.json(removed);
    } catch (writeError) {
      response.status(500).json({ error: "Unable to save content." });
    }
  },
);

app.get("/admin/login", (_request, response) => {
  response.sendFile(loginPath);
});

app.get("/admin/login.js", (_request, response) => {
  response.sendFile(loginScriptPath);
});

app.get("/admin", requireAdminPage, (_request, response) => {
  response.sendFile(adminPath);
});

app.get("/admin.js", requireAdminPage, (_request, response) => {
  response.sendFile(adminScriptPath);
});

app.get("/favicon.svg", (_request, response) => {
  response.sendFile(faviconPath);
});

app.use(express.static(distPath));
app.use((_request, response) => {
  response.status(404).json({ error: "Not found." });
});

app.listen(port, () => {
  console.log(`Quantum Crew backend listening on http://localhost:${port}`);
});
