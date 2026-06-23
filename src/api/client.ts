const API_URL = "http://localhost:3000/api";

export async function api<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  const responseText = await response.text();

  if (!responseText) {
    return {} as T;
  }

  return JSON.parse(responseText) as T;
}
