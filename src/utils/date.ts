/**
 * ✅ 通用日期格式轉換函式（使用原生 JS）
 * @param dateStr - 日期字串（例如 '2025-03-27T14:30:00+08:00'）
 * @param format - 指定格式，如 'yyyy/MM/dd'、'MM/dd HH:mm' 等
 * @returns 格式化後的字串
 */

export function formatDate(dateStr: string, format: string): string {
  if (!dateStr) return "";

  const date = new Date(dateStr);

  const yyyy = date.getFullYear();
  const MM = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const HH = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");

  // 替換格式字串中的標記
  return format
    .replace("yyyy", String(yyyy))
    .replace("MM", MM)
    .replace("dd", dd)
    .replace("HH", HH)
    .replace("mm", mm)
    .replace("ss", ss);
}
// formatDate('2025-03-27T14:30:00+08:00', 'yyyy/MM/dd');        // ➜ 2025/03/27
// formatDate('2025-03-27T14:30:00+08:00', 'MM/dd HH:mm');       // ➜ 03/27 14:30
// formatDate('2025-03-27T14:30:00+08:00', 'HH:mm:ss');          // ➜ 14:30:00
// formatDate('2025-03-27T14:30:00+08:00', 'yyyy/MM/dd HH:mm');  // ➜ 2025/03/27 14:30

/**
 * 根據索引生成日期字串，索引從0開始對應到日期01
 * 當索引超過30時，日期會循環（從01重新開始）
 * @param index 索引值（任意非負整數）
 * @returns 格式化的日期時間字串
 */
/**
 * 根據索引生成日期字串，基於當前日期往後加指定天數
 * @param daysToAdd 要往後加的天數（任意非負整數）
 * @returns 格式化的日期時間字串
 */
export function generateDateString(daysToAdd: number = 0): string {
  // 確保天數為非負數
  if (daysToAdd < 0) {
    throw new Error("天數必須是非負整數");
  }

  // 取得當前日期
  const currentDate = new Date();

  // 加上指定的天數
  currentDate.setDate(currentDate.getDate() + daysToAdd);

  // 格式化日期時間字串
  // 格式化為 ISO 字串，然後只取前面的部分並加上固定的時間
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, "0");
  const day = String(currentDate.getDate()).padStart(2, "0");

  // 返回格式化的日期時間字串
  return `${year}-${month}-${day}T10:55:39+08:00`;
}

export const isTimeInPast = (timeString: string): boolean => {
  // 解析輸入的時間字串為 Date 物件
  const givenTime = new Date(timeString);

  // 獲取當前時間
  const currentTime = new Date();
  // 設定當前時間為 15 秒後
  currentTime.setSeconds(currentTime.getSeconds() + 15);

  // 比較兩個時間
  // 如果給定時間小於當前時間，則表示已經過了
  return givenTime < currentTime;
};
