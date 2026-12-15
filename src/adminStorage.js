import {
  events as staticEvents,
  projects as staticProjects,
  team as staticTeam,
} from "./data";

export const ADMIN_ACCOUNTS = [
  {
    id: "suryanshqc",
    name: "Suryansh",
    passwordHash: "46a67ff6657b8c0f69702620ecbf91931f19ec65f2ebd43976c7ccc6ba9ef203",
  },
  {
    id: "govindqc",
    name: "Govind",
    passwordHash: "abc33d3e17aab8e40175d6f0eb5a4304655a2dd264c67919df91979147dccda2",
  },
  {
    id: "vijayantqc",
    name: "Vijayant Singh",
    passwordHash: "15cbb708e3ce4d25ece2e25b0b831022acb2cd30659b532bfb89930dfe508242",
  },
  {
    id: "sumitqc",
    name: "Sumit Mishra",
    passwordHash: "836a8f3fcac491ca098b31f2527a38bb49c0b473604822002cce6a4fd10406b3",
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
