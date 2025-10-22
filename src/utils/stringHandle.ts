/**
 * 根據指定規則對電子郵件地址進行遮罩處理：
 * 1. 對於電子信箱帳號 > 4 個字符的情況：
 *    - 顯示前 2 個和後 2 個字符
 *    - 將中間字符替換為星號（最多 3 個星號）
 * 2. 對於電子信箱帳號 <= 4 個字符的情況：
 *    - 4 個字符：顯示首尾，中間用 2 個星號遮罩
 *    - 3 個字符：顯示首尾，中間用 1 個星號遮罩
 *    - 2 個字符：顯示第一個，最後一個用 1 個星號遮罩
 *    - 1 個字符：完全遮罩為 1 個星號
 *
 * @param email 需要遮罩的電子郵件地址
 * @returns 遮罩後的電子郵件地址
 */
export const maskEmail = (email: string): string => {
  // 將電子郵件分割為帳號和網域部分
  const [account, domain] = email.split("@");

  // 根據帳號長度處理不同情況
  let maskedAccount: string;

  if (account.length > 4) {
    // 情況 1：帳號 > 4 個字符
    // 顯示前 2 個和後 2 個字符，中間用星號遮罩（最多 3 個星號）
    const asterisksCount = Math.min(3, account.length - 4);
    maskedAccount =
      account.substring(0, 2) +
      "*".repeat(asterisksCount) +
      account.substring(account.length - 2);
  } else {
    // 情況 2：帳號 <= 4 個字符
    switch (account.length) {
      case 4:
        // 顯示首尾，中間用 2 個星號遮罩
        maskedAccount = account[0] + "**" + account[3];
        break;
      case 3:
        // 顯示首尾，中間用 1 個星號遮罩
        maskedAccount = account[0] + "*" + account[2];
        break;
      case 2:
        // 顯示第一個，最後一個用 1 個星號遮罩
        maskedAccount = account[0] + "*";
        break;
      case 1:
        // 完全遮罩為 1 個星號
        maskedAccount = "*";
        break;
      default:
        // 空帳號（有效的電子郵件不應該發生這種情況）
        maskedAccount = "";
    }
  }

  // 返回遮罩後的帳號與網域組合
  return `${maskedAccount}@${domain}`;
};

/**
 * 產生一個隨機字串，適合用作 HTML 元素的 ID
 * @param prefix - ID 的前綴，默認為 'id'
 * @param length - 隨機部分的長度，默認為 8
 * @returns 隨機生成的 ID 字串
 */
export const generateRandomId = (
  prefix: string = "id",
  length: number = 8
): string => {
  // 定義可用於隨機 ID 的字符集 (字母和數字)
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";

  // 生成指定長度的隨機字串
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    result += chars.charAt(randomIndex);
  }

  // 確保 ID 開頭不是數字 (HTML ID 不應以數字開頭)
  return `${prefix}-${result}`;
};
