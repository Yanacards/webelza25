export type ApiError = { success: false; code: string; message: string };
export type ApiSuccess<T> = { success: true; data: T };

export async function postJson<T>(url: string, payload: unknown): Promise<ApiSuccess<T> | ApiError> {
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
  return (await res.json()) as ApiSuccess<T> | ApiError;
}
