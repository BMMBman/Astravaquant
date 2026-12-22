// Keep sheet identifiers stable while using descriptive public links.
export function publicModel(id: string): string {
  return id === "mtpi" ? "medium-term-trend" : id;
}

export function requestedModel(key = "model"): string | null {
  const slug = new URLSearchParams(location.search).get(key);
  return slug === "medium-term-trend" ? "mtpi" : slug;
}
