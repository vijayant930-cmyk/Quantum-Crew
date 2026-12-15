import {
  events as staticEvents,
  projects as staticProjects,
  team as staticTeam,
} from "./data";

export const ADMIN_ACCOUNTS = [
  {
    id: "suryansh",
    name: "Suryansh",
    passwordHash: "377a93bd702e2eb464d0cd311cdb3fd90b6740b58a821e9a332377cde64192b8",
  },
  {
    id: "govind",
    name: "Govind",
    passwordHash: "913dbca081f729c86d70ebbfc076cfcf4a7ec8cf303ce954551fbd99d0166b73",
  },
  {
    id: "vijayant",
    name: "Vijayant Singh",
    passwordHash: "6a721f6f3095921cba094b41bc2b04907c16f04c9fa8880b831b349c64c65db6",
  },
  {
    id: "sumit",
    name: "Sumit Mishra",
    passwordHash: "b547c276465fae79fc03e8f2ad4c3d47dbbace39fff06eb8b33051d3429a8819",
  },
];

export const ADMIN_SESSION_KEY = "quantumCrewAdminSession";
export const ADMIN_CONTENT_KEY = "quantumCrewAdminContent";

export async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function authenticateAdmin(login, password) {
  const normalizedLogin = login.trim().toLowerCase();
  const account = ADMIN_ACCOUNTS.find(
    (item) => item.id.toLowerCase() === normalizedLogin,
  );
  if (!account) return null;

  const passwordHash = await hashPassword(password);
  if (passwordHash !== account.passwordHash) return null;

  const session = { id: account.id, name: account.name };
  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
  return session;
}

export function getAdminSession() {
  try {
    return JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export function clearAdminSession() {
  localStorage.removeItem(ADMIN_SESSION_KEY);
}

export function getLocalContent() {
  try {
    const stored = JSON.parse(localStorage.getItem(ADMIN_CONTENT_KEY) || "null");
    if (!stored) return null;
    return stored;
  } catch {
    return null;
  }
}

export function saveLocalContent(collection, entries) {
  const current = getLocalContent() || {
    projects: staticProjects,
    events: staticEvents,
    team: staticTeam,
  };
  current[collection] = entries;
  localStorage.setItem(ADMIN_CONTENT_KEY, JSON.stringify(current));
}

export function getCollection(collection) {
  const local = getLocalContent();
  if (local?.[collection]) return local[collection];
  if (collection === "projects") return staticProjects;
  if (collection === "events") return staticEvents;
  if (collection === "team") return staticTeam;
  return [];
}
