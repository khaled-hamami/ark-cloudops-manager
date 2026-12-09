const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function api(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include", // makes the browser send the cookie
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  // not logged in: go back to login (but not for the /auth calls themselves)
  if (res.status === 401 && !path.startsWith("/auth/")) {
    localStorage.removeItem("user");
    window.location.href = "/login";
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Request failed");
  }

  return res.json();
}