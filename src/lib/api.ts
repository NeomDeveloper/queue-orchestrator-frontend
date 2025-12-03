export const api = {
  async get<T>(path: string): Promise<T> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}${path}`);

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    return res.json() as Promise<T>;
  },

  async post<T, B = unknown>(path: string, body: B): Promise<T> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    return res.json() as Promise<T>;
  }
};
