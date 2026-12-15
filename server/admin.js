const loginPanel = document.querySelector("#login-panel");
const loginForm = document.querySelector("#login-form");
const loginStatus = document.querySelector("#login-status");
const adminContent = document.querySelector("#admin-content");
const signedInAs = document.querySelector("#signed-in-as");
const entryList = document.querySelector("#entry-list");
const applicationPanel = document.querySelector("#application-panel");
const applicationDetails = document.querySelector("#application-details");
const status = document.querySelector("#status");
const collectionButtons = [...document.querySelectorAll("[data-collection]")];
const forms = {
  events: document.querySelector("#event-form"),
  projects: document.querySelector("#project-form"),
  team: document.querySelector("#team-form"),
};

let collection = "events";
let entries = [];
let selectedSlug = null;
let selectedEntry = null;

const templates = {
  events: {
    slug: "new-event",
    name: "New event",
    category: "Hackathons",
    status: "Planning",
    organiser: "",
    location: "",
    date: "",
    time: "",
    deadline: "",
    deadlineTime: "",
    participationStatus: "Not confirmed",
    registrationUrl: "",
    teamLeader: "",
    teamMembers: [],
    statusDetail: "",
    detail: "",
    createdAt: "",
    updatedAt: "",
  },
  projects: {
    slug: "new-project",
    name: "New project",
    category: "Innovation",
    status: "Planning",
    teamLeader: "",
    teamMembers: [],
    startDate: "",
    endDate: "",
    liveUrl: "",
    githubUrl: "",
    summary: "",
    problem: "",
    technologies: [],
    detail: "",
    createdAt: "",
    updatedAt: "",
  },
  team: {
    slug: "new-member",
    name: "New member",
    memberId: "",
    role: "",
    email: "",
    phone: "",
    portfolioUrl: "",
    linkedinUrl: "",
    instagramUrl: "",
    interests: "",
    bio: "",
    isTeamLeader: false,
    createdAt: "",
    updatedAt: "",
  },
};

function setStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.error || `Request failed (${response.status}).`);
  }
  return body;
}

function activeForm() {
  return forms[collection];
}

function listValue(value) {
  return Array.isArray(value) ? value.join(", ") : value || "";
}

function splitList(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function toLocalDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 16);
}

function populateForm(entry) {
  const form = activeForm();
  const data = entry || templates[collection];
  const values = {
    ...data,
    teamMembers: listValue(data.teamMembers),
    technologies: listValue(data.technologies),
    createdAt: toLocalDateTime(data.createdAt),
    updatedAt: toLocalDateTime(data.updatedAt),
  };

  [...form.elements].forEach((element) => {
    if (!element.name) return;
    if (element.type === "checkbox") {
      element.checked = Boolean(values[element.name]);
    } else {
      element.value = values[element.name] ?? "";
    }
  });
}

function formData() {
  const form = activeForm();
  const data = {};
  [...form.elements].forEach((element) => {
    if (!element.name) return;
    if (element.type === "checkbox") {
      data[element.name] = element.checked;
    } else {
      data[element.name] = element.value.trim();
    }
  });

  if (collection === "events" || collection === "projects") {
    data.teamMembers = splitList(data.teamMembers);
  }
  if (collection === "projects") {
    data.technologies = splitList(data.technologies);
  }

  const now = new Date().toISOString();
  data.updatedAt = now;
  data.createdAt =
    selectedSlug && selectedEntry?.createdAt
      ? selectedEntry.createdAt
      : now;

  return data;
}

function showAdmin(user) {
  loginPanel.hidden = true;
  adminContent.hidden = false;
  signedInAs.textContent = `Signed in as ${user.name} (${user.id})`;
  loadEntries();
}

async function checkSession() {
  try {
    const user = await api("/api/auth/me");
    showAdmin(user);
  } catch {
    loginPanel.hidden = false;
    adminContent.hidden = true;
  }
}

async function loadEntries() {
  setStatus("Loading…");
  try {
    entries = await api(
      collection === "applications"
        ? "/api/admin/applications"
        : `/api/content/${collection}`,
    );
    renderEntries();
    setStatus(`${entries.length} ${collection} loaded.`);
  } catch (error) {
    setStatus(error.message, true);
  }
}

function renderEntries() {
  entryList.replaceChildren();
  entries.forEach((entry) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent =
      entry.name || entry.fullName || entry.slug || entry.id;
    button.addEventListener("click", () => {
      selectedSlug = entry.slug;
      selectedEntry = entry;
      if (collection === "applications") {
        applicationDetails.value = JSON.stringify(entry, null, 2);
      } else {
        populateForm(entry);
      }
      setStatus(`Editing ${entry.slug}.`);
    });
    entryList.append(button);
  });
}

async function saveEntry(event) {
  event.preventDefault();
  const form = activeForm();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const entry = formData();
  try {
    if (selectedSlug) {
      await api(`/api/admin/${collection}/${encodeURIComponent(selectedSlug)}`, {
        method: "PUT",
        body: JSON.stringify(entry),
      });
      setStatus(`${entry.name || entry.slug} updated.`);
    } else {
      await api(`/api/admin/${collection}`, {
        method: "POST",
        body: JSON.stringify(entry),
      });
      setStatus(`${entry.name || entry.slug} added.`);
    }
    selectedSlug = entry.slug;
    selectedEntry = entry;
    await loadEntries();
  } catch (error) {
    setStatus(error.message, true);
  }
}

async function deleteEntry() {
  if (!selectedSlug) {
    setStatus("Select an entry to delete.", true);
    return;
  }
  if (!window.confirm(`Delete ${selectedSlug}?`)) return;

  try {
    await api(`/api/admin/${collection}/${encodeURIComponent(selectedSlug)}`, {
      method: "DELETE",
    });
    selectedSlug = null;
    selectedEntry = null;
    populateForm();
    setStatus("Entry deleted.");
    await loadEntries();
  } catch (error) {
    setStatus(error.message, true);
  }
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginStatus.textContent = "Signing in…";
  loginStatus.classList.remove("error");

  try {
    const user = await api("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        login: loginForm.login.value,
        password: loginForm.password.value,
      }),
    });
    loginForm.reset();
    showAdmin(user);
  } catch (error) {
    loginStatus.textContent = error.message;
    loginStatus.classList.add("error");
  }
});

document.querySelector("#logout").addEventListener("click", async () => {
  try {
    await api("/api/auth/logout", { method: "POST" });
  } finally {
    loginPanel.hidden = false;
    adminContent.hidden = true;
    loginStatus.textContent = "Signed out.";
  }
});

document.querySelector("#refresh").addEventListener("click", loadEntries);
document.querySelector("#new-entry").addEventListener("click", () => {
  selectedSlug = null;
  selectedEntry = null;
  populateForm();
  setStatus("New entry ready to edit.");
});

Object.values(forms).forEach((form) => {
  form.addEventListener("submit", saveEntry);
});

document.querySelector("#delete-event").addEventListener("click", deleteEntry);
document.querySelector("#delete-project").addEventListener("click", deleteEntry);
document.querySelector("#delete-team").addEventListener("click", deleteEntry);

collectionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    collection = button.dataset.collection;
    selectedSlug = null;
    selectedEntry = null;
    collectionButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const isApplications = collection === "applications";
    applicationPanel.hidden = !isApplications;
    document.querySelector("#new-entry").hidden = isApplications;
    document.querySelector("#refresh").hidden = false;
    Object.values(forms).forEach((form) => {
      form.hidden = isApplications || form !== forms[collection];
    });
    if (isApplications) {
      applicationDetails.value = "";
    } else {
      populateForm();
    }
    loadEntries();
  });
});

checkSession();
