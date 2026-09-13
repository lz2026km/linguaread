export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const max = 2 ** 32;
    const limit = max - (max % (i + 1));
    let r;
    do { r = crypto.getRandomValues(new Uint32Array(1))[0]; } while (r >= limit);
    const j = r % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function generateId(): string {
  return crypto.randomUUID();
}
