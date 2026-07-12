export const STORAGE_KEYS = {
    products: "stockflow_products",
    movements: "stockflow_movements",
    productSequence: "stockflow_product_sequence",
    movementSequence: "stockflow_movement_sequence"
};

export function readStorageArray(key) {
    try {
        const raw = localStorage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : [];

        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function writeStorageArray(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function nextStoredId(key) {
    const current = Number(localStorage.getItem(key) || "0") + 1;

    localStorage.setItem(key, String(current));

    return String(current);
}