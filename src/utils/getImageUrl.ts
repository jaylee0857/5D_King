// 定義一個立即執行函式，用來檢查瀏覽器是否支援 WebP 格式
// const isWebpSupported = (() => {
//   // 若非瀏覽器環境 (例如 SSR)，則預設不支援 WebP
//   if (typeof document === "undefined") return false;
//   try {
//     // 建立一個 canvas 元素，利用 canvas 進行 WebP 支援檢測
//     const canvas = document.createElement("canvas"); // 建立 canvas 元素
//     // 嘗試將 canvas 轉換成 WebP 格式的 data URL，並檢查結果字串是否以 'data:image/webp' 開頭
//     return canvas.toDataURL("image/webp").indexOf("data:image/webp") === 0;
//   } catch (e) {
//     console.log(e);
//     // 若過程中發生錯誤，則認定瀏覽器不支援 WebP
//     return false;
//   }
// })();

/**
 * 根據瀏覽器是否支援 WebP 格式，返回對應的圖片 URL
 * @param router 原始圖片檔名 (包含副檔名，如 image.png)
 * @returns 若支援 WebP，則轉換成 .webp 格式的路徑；若不支援，則使用原本副檔名的路徑
 */
export const getImageUrl = (router: string): string => {
  return new URL(`../assets/image/${router}?format=webp`, import.meta.url).href;
};
// export const getImageUrl = (router: string): string => {
//   // 如果瀏覽器支援 WebP，則將原始檔名的副檔名替換為 .webp
//   // 利用正則表達式，將最後一個點與其後面的字元取代為 '.webp'
//   // 根據當前模組的 URL 和圖片相對路徑，生成完整的圖片 URL，並回傳此 URL
//   const imgPath = `../assets/image/${router}${isWebpSupported ? "?format=webp" : ""}`;
//   return new URL(imgPath, import.meta.url).href;
// };
// export const getImageUrl = (router: string): string => {
//   // 獲取基本路徑（不含 assets 前綴，因為 rollupOptions 已添加）
//   const baseUrl = new URL(`../assets/image/${router}`, import.meta.url).href;
//   console.log(baseUrl);
//   // 根據 WebP 支援情況添加查詢參數
//   return isWebpSupported ? `${baseUrl}?format=webp` : baseUrl;
// };
