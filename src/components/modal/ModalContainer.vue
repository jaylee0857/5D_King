<!-- ModalContainer.vue -->
<template>
  <Teleport to="body">
    <div
      v-if="activeModal && modalComponent"
      class="modal-mask modal-container"
    >
      <component :is="modalComponent" />
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useModalStore } from "@/store/modal.store";
import modalMap from "@/_app/modals";

// 取得 modal 狀態
const modalStore = useModalStore();
// 計算目前要顯示的 modal 元件
const modalComponent = computed(() => {
  return modalStore.activeModal ? modalMap[modalStore.activeModal] : null;
});

// 目前開啟中的 modal 名稱
const activeModal = computed(() => modalStore.activeModal);
</script>
