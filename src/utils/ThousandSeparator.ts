/**
 * 將數值轉為千分位格式字串，支援 number、string 及 ComputedRef<number>
 */
export const thousandSeparator = (
  value: number | string | ComputedRef<number>
): string => {
  // 使用 unref 取得真正的值，不論是 ComputedRef 或原始值都可
  const raw = unref(value); // 若是 ComputedRef 則取 .value，否則直接回傳值

  const num = Number(raw); // 轉為數字
  if (isNaN(num)) return String(raw); // 若不是有效數字則回傳原始字串
  return num.toLocaleString(); // 加上千分位
};
