import { ref, Ref } from "vue";

/**
 * 創建一個倒數計時器
 * @param initialSeconds 初始秒數
 * @param onTick 每秒觸發的回調函式 (可選)
 * @param onComplete 倒數完成時的回調函式 (可選)
 * @returns 包含計時器狀態和控制方法的對象
 */
export const useReciprocal = (
  initialSeconds: number,
  onTick?: (seconds: number) => void,
  onComplete?: () => void
) => {
  // 使用Vue的ref來追蹤剩餘秒數
  const seconds: Ref<number> = ref(initialSeconds);
  let intervalId: number | null = null;
  const isRunning: Ref<boolean> = ref(false);

  /**
   * 開始倒數計時
   */
  const start = () => {
    if (isRunning.value) return;

    // 如果秒數為0，先重設
    if (seconds.value === 0) {
      seconds.value = initialSeconds;
    }

    isRunning.value = true;

    intervalId = window.setInterval(() => {
      if (seconds.value > 0) {
        seconds.value -= 1;
        // 觸發每秒回調
        if (onTick) onTick(seconds.value);
      } else {
        // 倒數完成
        stop();
        if (onComplete) onComplete();
      }
    }, 1000);
  };

  /**
   * 停止倒數計時
   */
  const stop = () => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
    isRunning.value = false;
  };

  /**
   * 重設倒數計時器
   * @param newValue 可選的新秒數值
   */
  const reset = (newValue?: number) => {
    stop();
    seconds.value = newValue !== undefined ? newValue : initialSeconds;
  };

  /**
   * 銷毀計時器，清理資源
   */
  const destroy = () => {
    stop();
  };

  return {
    seconds, // 當前剩餘秒數 (Ref)
    isRunning, // 是否正在運行 (Ref)
    start, // 開始函式
    stop, // 停止函式
    reset, // 重設函式
    destroy // 銷毀函式
  };
};

export default useReciprocal;
