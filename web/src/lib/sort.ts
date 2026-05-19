export const sortByCreatedAtDesc = <T extends { createdAt: Date }>(
  items: T[],
): T[] =>
  [...items].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
  );
