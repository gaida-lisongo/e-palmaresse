export type RequestCacheOptions = {
  /**
   * Unique key for the cache entry. If omitted, caching is disabled.
   * Recommended: include the full URL + query string.
   */
  key: string;
  /**
   * Cache TTL in milliseconds.
   */
  ttlMs: number;
  /**
   * Force bypass the cache (still refreshes it on success).
   */
  bypass?: boolean;
};

export type RequestCallbacks<T> = {
  onSuccess?: (data: T) => void;
  onError?: (error: RequestError) => void;
  onFinally?: () => void;
};

export type RequestError = {
  message: string;
  status?: number;
  details?: unknown;
};

export type RequestResult<T> =
  | { ok: true; status: number; data: T; fromCache: boolean }
  | { ok: false; status?: number; error: RequestError; fromCache: false };

type CacheEntry = { expiresAt: number; status: number; value: unknown };

function getCacheStore(): Map<string, CacheEntry> {
  const globalKey = "__nextjs_admin_request_cache__";
  const globalObj = globalThis as unknown as Record<string, unknown>;
  const existing = globalObj[globalKey];
  if (existing instanceof Map) return existing as Map<string, CacheEntry>;

  const store = new Map<string, CacheEntry>();
  globalObj[globalKey] = store;
  return store;
}

export function invalidateRequestCache(keyPrefix?: string) {
  const store = getCacheStore();
  if (!keyPrefix) {
    store.clear();
    return;
  }
  for (const key of store.keys()) {
    if (key.startsWith(keyPrefix)) store.delete(key);
  }
}

export type RequestOptions<T> = {
  url: string;
  init?: RequestInit & {
    /**
     * Next.js fetch options (supported in Server Components / Route Handlers).
     * Safe to pass; ignored by the runtime where unsupported.
     */
    next?: { revalidate?: number; tags?: string[] };
  };
  /**
   * If provided, wraps the request with a simple in-memory TTL cache.
   * Note: in-memory cache is best-effort (serverless instances may not share state).
   */
  cache?: RequestCacheOptions;
  callbacks?: RequestCallbacks<T>;
  /**
   * Convenience: provide a JSON body without manually calling JSON.stringify.
   * If `init.method` is not provided, defaults to POST.
   */
  json?: unknown;
  /**
   * Defaults to JSON when possible.
   */
  parseAs?: "json" | "text";
};

async function safeParseJson(response: Response): Promise<unknown | undefined> {
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) return undefined;
  try {
    return await response.json();
  } catch {
    return undefined;
  }
}

function toError(message: string, status?: number, details?: unknown): RequestError {
  return { message, status, details };
}

export async function request<T>(options: RequestOptions<T>): Promise<RequestResult<T>> {
  const { url, init, cache, callbacks, json: jsonBody, parseAs = "json" } = options;
  const store = cache?.key ? getCacheStore() : undefined;

  if (store && cache && !cache.bypass) {
    const cached = store.get(cache.key);
    if (cached && cached.expiresAt > Date.now()) {
      const data = cached.value as T;
      callbacks?.onSuccess?.(data);
      callbacks?.onFinally?.();
      return { ok: true, status: cached.status, data, fromCache: true };
    }
  }

  try {
    if (jsonBody !== undefined && init?.body !== undefined) {
      const error = toError("Provide either `json` or `init.body`, not both.");
      callbacks?.onError?.(error);
      callbacks?.onFinally?.();
      return { ok: false, error, fromCache: false };
    }

    const method: RequestInit["method"] =
      init?.method || (jsonBody !== undefined ? "POST" : "GET");

    const response = await fetch(url, {
      ...init,
      method,
      body: jsonBody !== undefined ? JSON.stringify(jsonBody) : init?.body,
      headers: {
        "content-type": "application/json",
        ...(init?.headers || {}),
      },
    });

    const jsonPayload =
      parseAs === "json" ? await safeParseJson(response) : undefined;
    const text = parseAs === "text" ? await response.text() : undefined;
    const payload = (parseAs === "text" ? text : jsonPayload) as unknown;

    if (!response.ok) {
      const apiErrorMessage =
        typeof payload === "object" && payload && "error" in (payload as Record<string, unknown>)
          ? String((payload as Record<string, unknown>).error)
          : undefined;
      const error = toError(
        apiErrorMessage || `Request failed (${response.status})`,
        response.status,
        payload,
      );
      callbacks?.onError?.(error);
      callbacks?.onFinally?.();
      return { ok: false, status: response.status, error, fromCache: false };
    }

    const data = payload as T;

    if (store && cache?.key) {
      store.set(cache.key, {
        expiresAt: Date.now() + cache.ttlMs,
        status: response.status,
        value: data,
      });
    }

    callbacks?.onSuccess?.(data);
    callbacks?.onFinally?.();
    return { ok: true, status: response.status, data, fromCache: false };
  } catch (cause) {
    const error = toError("Network error", undefined, cause);
    callbacks?.onError?.(error);
    callbacks?.onFinally?.();
    return { ok: false, error, fromCache: false };
  }
}
