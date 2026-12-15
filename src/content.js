import { useEffect, useState } from "react";

const apiUrl = import.meta.env.VITE_CONTENT_API_URL?.trim().replace(/\/+$/, "");

export function useContent(collection, fallback) {
  const [items, setItems] = useState(fallback);

  useEffect(() => {
    if (!apiUrl) return undefined;

    const controller = new AbortController();

    fetch(`${apiUrl}/api/content/${collection}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Content request failed (${response.status}).`);
        }
        return response.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setItems(data);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.warn(`Unable to load ${collection} from the backend.`, error);
        }
      });

    return () => controller.abort();
  }, [collection]);

  return items;
}
