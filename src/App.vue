<script setup lang="ts">
/* 📦 外部函式庫 */
import { computed, defineAsyncComponent, provide, onMounted, watch } from "vue";
import { isNil, defaultTo, path } from "ramda";

/* 📌 路由與工具 */
import { useRoute } from "vue-router";
import { useDevice } from "@/utils/useDevice"; // 🔹 判斷裝置類型

/* 🧩 Pinia Store */
import { useModalStore } from "@/store/modal.store"; // 🧠 Modal 管理 Store

/* 🧱 組件 */
import ModalContainer from "@/components/modal/ModalContainer.vue";
import DialogModal from "@/components/modal/DialogModal.vue";
/* 🧩 判斷是否連線 */
import { useNetworkReconnect } from "@/composables/useNetworkReconnect";

// 🔹 初始化變數
const route = useRoute();
const modalStore = useModalStore();
const { isMobile } = useDevice(); // 判斷是否為 mobile 裝置

// 📡 提供 `isMobile` 給所有子組件
provide("isMobile", isMobile);

// 💡 根據當前裝置與路由 meta 計算 layout 名稱
const layout = computed(() => {
  if (isNil(route?.path)) return null;

  const currentLayout = defaultTo("layout-error")(
    path(["meta", "layout"], route)
  );
  const useAwd = defaultTo(false)(path(["meta", "useAwd"], route));
  const useSameLayout = defaultTo(false)(
    path(["meta", "awdUseSameLayout"], route)
  );
  const mobileLayout = currentLayout + "-mobile";

  // console.log(useSameLayout, "useSameLayout");

  return useAwd && !useSameLayout && isMobile.value
    ? mobileLayout
    : currentLayout;
});

// 🧠 根據 device 自動載入 desktop 或 mobile component
const getComponent = (vnode: VNode) => {
  if (vnode?.type && typeof vnode.type === "object") {
    const componentType = vnode.type as {
      desktop?: () => Promise<Component>;
      mobile?: () => Promise<Component>;
    };

    if ("desktop" in componentType && "mobile" in componentType) {
      const selectedComponent = isMobile.value
        ? componentType.mobile
        : componentType.desktop;
      return defineAsyncComponent({ loader: selectedComponent });
    }
  }
  return vnode;
};
const init = () => {
  useNetworkReconnect();
};
init();
// 🚀 首次進入網站，若 localStorage 未記錄成年驗證則顯示彈窗
onMounted(() => {
  const noShow = localStorage.getItem("noAgePopup") === "true";
  if (!noShow) {
    modalStore.openModal("system/AdultCertificationModal");
  }
});

// 🔁 切換路由時，動態為 body 添加特殊 class（ex: page-index）
watch(
  () => route.path,
  (newRoute) => {
    // console.log(newRoute);
    if (newRoute === "/home") {
      document.body.classList.add("page-index");
    } else {
      document.body.classList.remove("page-index");
    }
  }
);
</script>

<template>
  <!-- 根據計算屬性 layout 動態載入 layout 組件 -->
  <component :is="layout">
    <router-view v-slot="{ Component }">
      <!-- 根據裝置選擇 desktop 或 mobile 版本的元件 -->
      <component :is="getComponent(Component)" />
    </router-view>
  </component>

  <ModalContainer />
  <!-- 功能性彈窗 -->
  <DialogModal />
  <!-- 提示型彈窗 -->
</template>
