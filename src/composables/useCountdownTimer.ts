/**
 * 倒數計時 composable
 * @param targetTime 倒數目標時間（可以是字串或 Date 物件）
 * @returns 倒數文字 countdownText（例如：3天 12:23:45）
 */
export function useCountdownTimer(targetTime: Ref<string | Date>) {
  const countdownText = ref("0天 00:00:00"); // 預設倒數文字
  let timer: ReturnType<typeof setInterval> | null = null; // 計時器

  // 更新倒數時間的函式
  const updateCountdown = () => {
    const now = new Date().getTime(); // 當前時間
    const target = new Date(targetTime.value).getTime(); // 目標時間
    const diff = target - now; // 剩餘毫秒數

    if (diff <= 0) {
      // 若倒數結束，顯示預設文字並停止計時器
      countdownText.value = "0天 00:00:00";
      if (timer) clearInterval(timer);
      return;
    }

    // 計算天、時、分、秒
    const seconds = Math.floor(diff / 1000) % 60;
    const minutes = Math.floor(diff / 1000 / 60) % 60;
    const hours = Math.floor(diff / 1000 / 60 / 60) % 24;
    const days = Math.floor(diff / 1000 / 60 / 60 / 24);

    // 格式化並更新 countdownText
    countdownText.value = `${days}天 ${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  // 每秒執行一次 updateCountdown
  const startTimer = () => {
    updateCountdown(); // 初始化先跑一次
    timer = setInterval(updateCountdown, 1000);
  };

  // 監聽 targetTime 改變時，重啟計時器
  watch(targetTime, () => {
    if (timer) clearInterval(timer);
    startTimer();
  });

  // 卸載元件時清除計時器
  onUnmounted(() => {
    if (timer) clearInterval(timer);
  });

  // 啟動倒數
  startTimer();

  return {
    countdownText // 將格式化後的倒數文字提供出去
  };
}
