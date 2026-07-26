export type IndexKeySelector<TValue, TKey> = (
  value: TValue,
  index: number,
  values: readonly TValue[],
) => TKey;

/** Indexes values by key; later values replace earlier duplicate keys. */
export function keyBy<TValue, TKey>(
  values: readonly TValue[],
  selectKey: IndexKeySelector<TValue, TKey>,
): Map<TKey, TValue> {
  const index = new Map<TKey, TValue>();
  values.forEach((value, position) => {
    index.set(selectKey(value, position, values), value);
  });
  return index;
}
