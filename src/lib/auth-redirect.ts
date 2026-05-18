/** Full-page navigation so the auth cookie is sent before dashboard middleware runs. */
export function redirectToDashboard() {
  if (typeof window !== "undefined") {
    window.location.assign("/dashboard");
  }
}
