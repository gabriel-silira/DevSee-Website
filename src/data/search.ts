export function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}
export function matches(
  text: string,
  category: string,
  query: string,
  filter: string,
) {
  return (
    (!filter || filter === category) &&
    normalize(text).includes(normalize(query))
  );
}
