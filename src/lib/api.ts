export function apiUrl(path: string) {
  return `/api/v1/${path.replace(/^\/+/, "")}`;
}
