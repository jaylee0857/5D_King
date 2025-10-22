/**
 * 將輸入字串中的數字轉為千分位格式
 * @param input 使用者輸入的字串（可能包含非數字）
 * @returns 已格式化的千分位字串
 */
export function formatThousandSeparator(input: string | number): string {
  const num =
    typeof input === "number"
      ? input
      : parseInt(input.replace(/[^\d]/g, ""), 10);

  if (isNaN(num)) return "0";

  return num.toLocaleString("en-US");
}
