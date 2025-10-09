import http from "./http";

/**
 * Register organiser
 * backend expects form-data:
 *   organiser -> JSON string
 *   password  -> plain string
 */
export async function registerOrganiser(organiserObj, password) {
  const fd = new FormData();
  fd.append("organiser", JSON.stringify(organiserObj));
  fd.append("password", password);

  const res = await http.post("/organiser/add", fd, { validateStatus: () => true });
  // handle common statuses
  if (res.status === 200) return res.data;
  if (res.status === 406) throw new Error("Email not acceptable (server rejected).");
  throw new Error(res?.data?.message || "Registration failed");
}

/**
 * Login organiser
 * backend expects form-data:
 *   email
 *   password
 */
export async function loginOrganiser(email, password) {
  const fd = new FormData();
  fd.append("email", email);
  fd.append("password", password);

  const res = await http.post("/organiser/login", fd, { validateStatus: () => true });
  if (res.status === 200) return res.data;
  if (res.status === 401) throw new Error("Invalid credentials");
  throw new Error(res?.data?.message || "Login failed");
}
