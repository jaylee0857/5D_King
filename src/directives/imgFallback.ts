import { getImageUrl } from "@/utils/getImageUrl";

export default {
  mounted(el, binding) {
    // 儲存原始圖片來源和後備圖片來源
    el._originalSrc = el.src;
    el._fallbackSrc = binding.value || getImageUrl("not-found-image.png");

    // 處理圖片載入錯誤 (使用命名函數以便後續移除)
    el._handleError = () => {
      if (el.src !== el._fallbackSrc) {
        el.src = el._fallbackSrc;
      }
    };

    // 使用 addEventListener 而非直接賦值，便於清理
    el.addEventListener("error", el._handleError);

    // 只有在圖片已經有 src 且尚未完成加載時才需要重置
    if (el.src && !el.complete) {
      const currentSrc = el.src;
      el.src = currentSrc;
    }
  },

  // 當綁定值更新時更新預設圖片
  updated(el, binding) {
    // 更新保存的後備圖片路徑
    const newFallback = binding.value || getImageUrl("not-found-image.png");

    // 只在後備圖片變更或圖片源變更時才執行測試
    if (newFallback !== el._fallbackSrc || el._lastTestedSrc !== el.src) {
      el._fallbackSrc = newFallback;
      el._lastTestedSrc = el.src;

      // 使用測試圖片檢查當前 src 是否可加載
      const testImg = new Image();
      testImg.onload = () => {
        // 圖片加載成功，無需操作
        testImg.onload = null;
        testImg.onerror = null;
      };
      testImg.onerror = () => {
        // 如果無法加載，切換到後備圖片
        if (el.src !== el._fallbackSrc) {
          el.src = el._fallbackSrc;
        }
        testImg.onload = null;
        testImg.onerror = null;
      };
      testImg.src = el.src;
    }
  },

  // 清理事件監聽器和引用
  unmounted(el) {
    if (el._handleError) {
      el.removeEventListener("error", el._handleError);
      delete el._handleError;
      delete el._originalSrc;
      delete el._fallbackSrc;
      delete el._lastTestedSrc;
    }
  }
};
