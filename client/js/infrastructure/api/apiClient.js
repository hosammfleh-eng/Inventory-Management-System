export const API_BASE_URL = "http://localhost:3000";

export async function apiRequest(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
            "Content-Type": "application/json"
        },
        ...options
    });

    let payload = null;

    try {
        payload = await response.json();
    } catch {}

    if (!response.ok) {
        throw new Error(payload?.message || "Request failed");
    }

    return payload?.data ?? payload;
}