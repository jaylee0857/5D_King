// 📁 src/composables/useNetworkReconnect.ts
import { useDialogStore } from "@/store/dialog.store";
import { useUserStore } from "@/store/user.store";

export const useNetworkReconnect = () => {
  let disconnectTimer = null; // 用來記錄 setTimeout 的計時器 ID
  const dialogStore = useDialogStore();
  const userStore = useUserStore();

  // 當瀏覽器偵測到離線時觸發
  window.addEventListener("offline", () => {
    console.log("偵測到離線狀態，開始計時 30 秒");

    // 如果已經有計時器存在，先清除，避免重複計時
    if (disconnectTimer) {
      clearTimeout(disconnectTimer);
    }

    // 開始一個 30 秒的倒數計時
    disconnectTimer = setTimeout(() => {
      // 如果 30 秒後還是離線，就顯示提示視窗
      if (!navigator.onLine) {
        dialogStore.show({
          title: "提示",
          message: ["連線已中斷，請重新登入"]
        });
        userStore.onLogout(false);
      }
    }, 30000); // 30000 毫秒等於 30 秒
  });

  // 當瀏覽器偵測到恢復上線時觸發
  window.addEventListener("online", () => {
    console.log("網路已恢復連線");
    // 如果存在計時器，代表之前有斷線過，這時清除計時器
    if (disconnectTimer) {
      clearTimeout(disconnectTimer); // 清除未完成的倒數
      disconnectTimer = null; // 重設變數，避免誤判
    }
  });
};
