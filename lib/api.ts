import { CONFIG } from "./config";
import { getAccessToken } from "./auth";

interface FetchOptions extends RequestInit {
  requiresAuth?: boolean;
}

function getErrorMessage(data: unknown): string {
  if (typeof data === "string" && data.trim()) return data;

  if (typeof data === "object" && data !== null && "message" in data) {
    const message = data.message;
    if (Array.isArray(message)) {
      const messages = message.filter((item): item is string => typeof item === "string");
      if (messages.length) return messages.join(", ");
    }
    if (typeof message === "string" && message.trim()) return message;
  }

  return "An unexpected error occurred.";
}

export async function apiClient<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { requiresAuth = false, headers, ...restOptions } = options;

  const defaultHeaders: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (requiresAuth) {
    const token = getAccessToken();
    if (token) {
      defaultHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${CONFIG.API_BASE_URL}${endpoint}`, {
    headers: {
      ...defaultHeaders,
      ...headers,
    },
    ...restOptions,
  });

  const responseText = await response.text();
  const contentType = response.headers.get("content-type") ?? "";
  const data: unknown = responseText
    ? contentType.includes("json")
      ? JSON.parse(responseText)
      : responseText
    : undefined;

  if (!response.ok) {
    throw new Error(getErrorMessage(data));
  }

  return data as T;
}