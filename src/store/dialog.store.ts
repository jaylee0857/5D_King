/**
 * ============================================================
 * 💬 Dialog Store 使用說明
 * ============================================================
 * 此 store 用於顯示簡單提示彈窗（DialogModal.vue）
 * 可傳入標題、訊息，並選擇是否顯示按鈕、執行按鈕行為或導向連結
 *
 * ✅ 支援六種常見情境如下：
 *
 * 📘 情境 1：純文字提示（無按鈕）
 * dialogStore.show({
 *   title: "提示",                    // 顯示的標題文字
 *   message: ["操作成功"]            // 支援單行或多行訊息（陣列）
 *   // 沒有 confirmText、btnAction、link 時 → 純提示用途
 * });
 *
 * 📘 情境 2：提示 + 動作按鈕（例如：刪除確認）
 * dialogStore.show({
 *   title: "提示",
 *   message: ["是否確定刪除？"],
 *   confirmText: "刪除",             // 按鈕文字
 *   btnAction: () => {
 *     // ✅ 點擊按鈕時執行的動作，例如呼叫 API
 *     console.log("確認刪除");
 *   }
 * });
 *
 * 📘 情境 3：提示 + 導向連結（例如：客服或幫助頁）
 * dialogStore.show({
 *   title: "提示",
 *   message: ["請前往客服聯繫"],
 *   confirmText: "前往",             // 按鈕顯示文字
 *   link: "https://line.me/ti/p/@5dking888" // ✅ 點擊按鈕導向的網址
 *   // 若設有 link，會優先於 btnAction 被使用
 * });
 *
 * 📘 情境 4：動態內容（變數渲染）+ 按鈕操作
 * const info = { name: "小明" };
 * dialogStore.show({
 *   title: "提示",
 *   message: [
 *     `要將 <strong>${info.name}</strong>`,   // ✅ 支援 HTML
 *     "移除常用名單嗎？"
 *   ],
 *   confirmText: "移除",
 *   btnAction: () => {
 *     console.log(`${info.name} 已被移除`);
 *   }
 * });
 *
 * 📘 情境 5：連續彈窗（先關閉第一個，再顯示下一個提示）
 * dialogStore.show({
 *   title: "提示",
 *   message: ["是否確認刪除？"],
 *   confirmText: "刪除",
 *   btnAction: () => {
 *     console.log("✅ 已送出刪除請求");
 *     // 使用 showAfterClose 顯示第二個提示
 *     dialogStore.showAfterClose({
 *       title: "提示",
 *       message: ["已成功刪除"]
 *     });
 *   }
 * });
 *
 * 📘 情境 6：雙按鈕（取消 + 確認）
 * dialogStore.show({
 *   title: "提醒",
 *   message: ["是否取消本次贈禮？"],
 *   cancelText: "取消贈禮",          // ❌ 左側取消按鈕文字
 *   confirmText: "繼續贈禮",         // ✅ 右側確認按鈕文字
 *   cancelAction: () => {
 *     // ❌ 點擊取消按鈕時執行的動作
 *     console.log("使用者取消贈禮");
 *   },
 *   btnAction: () => {
 *     // ✅ 點擊確認按鈕時執行的動作
 *     console.log("使用者繼續贈禮");
 *   }
 * });
 * ============================================================
 */
import { defineStore } from "pinia";
import { ref } from "vue";

export const useDialogStore = defineStore("dialog", () => {
  const isVisible = ref(false); // 是否顯示 Dialog
  const title = ref(""); // Dialog 標題
  const message = ref<string[]>([]); // Dialog 內容訊息，可多行
  const confirmText = ref(""); // 確認按鈕文字
  const cancelText = ref(""); // 取消按鈕文字（新增 ✅）
  const link = ref<string | null>(null); // 確認按鈕導向的連結
  const btnAction = ref<(() => void) | null>(null); // 確認按鈕的執行動作
  const cancelAction = ref<(() => void) | null>(null); // 取消按鈕的執行動作（新增 ✅）

  /**
   * 顯示提示視窗
   */
  const show = (options: {
    title: string;
    message: string[];
    confirmText?: string;
    cancelText?: string;
    link?: string;
    btnAction?: () => void;
    cancelAction?: () => void;
  }) => {
    isVisible.value = true;
    title.value = options.title;
    message.value = options.message;
    confirmText.value = options.confirmText || "";
    link.value = options.link || null;
    btnAction.value = options.btnAction || null;
    cancelText.value = options.cancelText || "";
    cancelAction.value = options.cancelAction || null;
  };

  /**
   * 關閉提示視窗
   */
  const closeDialog = () => {
    isVisible.value = false;
    title.value = "";
    message.value = [];
    confirmText.value = "";
    cancelText.value = "";
    link.value = null;
    btnAction.value = null;
    cancelAction.value = null;
  };

  /**
   * 鏈式顯示 Dialog（先關閉目前，再顯示下一個）
   */
  const showAfterClose = (options: {
    title: string;
    message: string[];
    confirmText?: string;
    cancelText?: string;
    link?: string;
    btnAction?: () => void;
    cancelAction?: () => void;
  }) => {
    closeDialog();
    setTimeout(() => {
      show(options);
    }, 0);
  };

  return {
    isVisible,
    title,
    message,
    confirmText,
    link,
    btnAction,
    cancelText,
    cancelAction,
    show,
    closeDialog,
    showAfterClose // ✅ 導出 showAfterClose 工具方法
  };
});
