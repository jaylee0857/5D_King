export default {
  mounted(el: HTMLElement, binding: any) {
    const handler = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      console.log("👉 觸發 click，target：", target);

      // 白名單 selector：所有不該觸發的區域
      const excludeSelectors = [
        ".modal-container",
        ".dialog-container",
        ".popup-mask"
      ];

      // ✅ 只要有一個 ancestor 符合排除條件，就算排除
      const isExcluded = excludeSelectors.some((selector) =>
        target.closest(selector)
      );

      const isInsideSelf = el.contains(target);
      console.log("✅ 是否在原本元素內：", isInsideSelf);
      console.log("✅ 是否在排除彈窗區域：", isExcluded);

      if (!isInsideSelf && !isExcluded) {
        console.log("🚨 外部點擊，執行 callback");
        binding.value(event);
      } else {
        console.log("👍 忽略這次點擊");
      }
    };

    // ✅ 使用 TypeScript 的斷言，避免型別錯誤
    (el as any).__clickOutside__ = handler;

    document.addEventListener("click", handler);
  },

  unmounted(el: HTMLElement) {
    // ✅ 同樣使用斷言
    document.removeEventListener("click", (el as any).__clickOutside__);
    delete (el as any).__clickOutside__;
  }
};
