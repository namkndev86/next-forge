export type QueryKeyFactory<T extends string> = {
  all: readonly [T];
  lists: () => readonly [...readonly [T], "list"];
  list: (filters: Record<string, unknown>) => readonly [...readonly [...readonly [T], "list"], Record<string, unknown>];
  details: () => readonly [...readonly [T], "detail"];
  detail: (id: string | number) => readonly [...readonly [...readonly [T], "detail"], string | number];
};

export function createQueryKeys<T extends string>(entity: T): QueryKeyFactory<T> {
  return {
    all: [entity] as const,
    lists: () => [entity, "list"] as const,
    list: (filters: Record<string, unknown>) => [entity, "list", filters] as const,
    details: () => [entity, "detail"] as const,
    detail: (id: string | number) => [entity, "detail", id] as const,
  };
}
