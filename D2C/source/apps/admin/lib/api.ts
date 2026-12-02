// One helper for every call to the gateway: adds the login token and turns errors into messages.

export async function api<T>(path: string, options: { method?: string; body?: unknown } = {}): Promise<T> {
  const token = localStorage.getItem("token");
  const response = await fetch(`/api${path}`, {
    method: options.method ?? "GET",
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });

  // Logged out or token expired: back to the login page.
  if (response.status === 401 && path !== "/auth/login") {
    localStorage.removeItem("token");
    window.location.href = "/login";
    throw new Error("Please log in");
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "Something went wrong");
  return data as T;
}
