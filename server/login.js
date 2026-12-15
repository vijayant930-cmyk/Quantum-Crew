const form = document.querySelector("#login-form");
const status = document.querySelector("#status");
const submitButton = form.querySelector("button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  status.textContent = "Signing in…";
  submitButton.disabled = true;

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        login: form.login.value,
        password: form.password.value,
      }),
    });
    const body = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(body.error || "Sign-in failed.");
    }

    window.location.assign("/admin");
  } catch (error) {
    status.textContent = error.message;
    submitButton.disabled = false;
  }
});
