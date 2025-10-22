// src/store/eventBus.store.ts
import { defineStore } from "pinia";
import { ref } from "vue";

// 定義泛型回調函數的類型
export interface CallbackItem<T = any> {
  id: string; // 回調函數的唯一ID
  callback: (...args: T[]) => unknown; // 回調函數，明確定義參數和返回類型
  once?: boolean; // 是否只執行一次
  group?: string; // 可選的分組名稱，用於批量管理
}

export const useEventBusStore = defineStore("eventBus", () => {
  // 存儲所有回調函數
  const callbacks = ref<CallbackItem<any>[]>([]);

  /**
   * 註冊一個回調函數
   * @param id 回調函數的唯一ID
   * @param callback 回調函數
   * @param options 選項 (once, group)
   * @returns 回調函數的ID，可用於後續移除
   */
  function register<T = any>(
    id: string,
    callback: (...args: T[]) => unknown,
    options: { once?: boolean; group?: string } = {}
  ): string {
    // 檢查是否已有相同ID的回調函數
    const existingIndex = callbacks.value.findIndex((item) => item.id === id);

    // 如果已存在，則更新現有的回調函數
    if (existingIndex !== -1) {
      callbacks.value[existingIndex] = {
        id,
        callback,
        once: options.once || false,
        group: options.group
      };
    } else {
      // 否則新增一個回調函數
      callbacks.value.push({
        id,
        callback,
        once: options.once || false,
        group: options.group
      });
    }

    return id;
  }

  /**
   * 觸發指定ID的回調函數
   * @param id 回調函數的唯一ID
   * @param args 傳遞給回調函數的參數
   * @returns 回調函數的返回值
   */
  function trigger(id: string, ...args: any[]) {
    const callbackItem = callbacks.value.find((item) => item.id === id);

    if (!callbackItem) {
      console.warn(`No callback found with id: ${id}`);
      return null;
    }

    // 執行回調函數
    const result = callbackItem.callback(...args);

    // 如果是一次性回調，則執行後移除
    if (callbackItem.once) {
      remove(id);
    }

    return result;
  }

  /**
   * 觸發同一分組下的所有回調函數
   * @param group 分組名稱
   * @param args 傳遞給回調函數的參數
   * @returns 是否有回調函數被觸發
   */
  function triggerGroup(group: string, ...args: any[]): boolean {
    const groupCallbacks = callbacks.value.filter(
      (item) => item.group === group
    );

    if (groupCallbacks.length === 0) {
      console.warn(`No callbacks found in group: ${group}`);
      return false;
    }

    // 執行所有回調函數
    groupCallbacks.forEach((item) => {
      item.callback(...args);

      // 如果是一次性回調，則執行後移除
      if (item.once) {
        remove(item.id);
      }
    });

    return true;
  }

  /**
   * 移除指定ID的回調函數
   * @param id 回調函數的唯一ID
   * @returns 是否成功移除
   */
  function remove(id: string): boolean {
    const initialLength = callbacks.value.length;
    callbacks.value = callbacks.value.filter((item) => item.id !== id);
    return callbacks.value.length !== initialLength;
  }

  /**
   * 移除指定分組的所有回調函數
   * @param group 分組名稱
   * @returns 移除的回調函數數量
   */
  function removeGroup(group: string): number {
    const initialLength = callbacks.value.length;
    callbacks.value = callbacks.value.filter((item) => item.group !== group);
    return initialLength - callbacks.value.length;
  }

  /**
   * 檢查是否存在指定ID的回調函數
   * @param id 回調函數的唯一ID
   * @returns 是否存在
   */
  function has(id: string): boolean {
    return callbacks.value.some((item) => item.id === id);
  }

  /**
   * 清除所有回調函數
   */
  function clear(): void {
    callbacks.value = [];
  }

  return {
    register,
    trigger,
    triggerGroup,
    remove,
    removeGroup,
    has,
    clear
  };
});
