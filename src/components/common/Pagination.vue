<script setup lang="ts">
import { PaginationModel } from "@/models/common.modal";

// 接收 `paginate` 參數
const props = defineProps<{ paginate: PaginationModel }>();

// 事件通知父組件換頁
const emit = defineEmits(["pageChange"]);

// 計算是否可以點擊「上一頁」
const isPrevDisabled = computed(() => props.paginate.page <= 1);

// 計算是否可以點擊「下一頁」
const isNextDisabled = computed(
  () => props.paginate.page >= props.paginate.totalPages
);

// 生成頁碼按鈕 (1 ~ totalPages)
const pageNumbers = computed(() => {
  return Array.from({ length: props.paginate.totalPages }, (_, i) => i + 1);
});

// 變更頁碼時發送事件
const changePage = (page: number) => {
  if (page !== props.paginate.page) {
    emit("pageChange", page);
  }
};
</script>

<template>
  <div class="pagination">
    <!-- 上一頁 -->
    <button
      class="prev-page"
      :disabled="isPrevDisabled"
      @click="changePage(paginate.page - 1)"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
        <path
          d="M7.7,1.7l-3.9,4C3.7,5.8,3.7,5.9,3.7,6c0,0.1,0,0.2,0.1,0.3l3.9,4c0.1,0.1,0.2,0.1,0.2,0.1c0.1,0,0.2,0,0.2-0.1
        c0.1-0.1,0.1-0.2,0.1-0.2c0-0.1,0-0.2-0.1-0.2L4.5,6l3.7-3.8C8.3,2.2,8.3,2.1,8.3,2s0-0.2-0.1-0.2C8.1,1.7,8,1.7,7.9,1.7
        C7.8,1.7,7.8,1.7,7.7,1.7L7.7,1.7z"
        />
      </svg>
    </button>

    <!-- 頁碼按鈕 -->
    <div class="page-buttons">
      <button
        v-for="page in pageNumbers"
        :key="page"
        @click="changePage(page)"
        :class="{ active: page === paginate.page }"
      >
        {{ page }}
      </button>
    </div>

    <!-- 下一頁 -->
    <button
      class="next-page"
      :disabled="isNextDisabled"
      @click="changePage(paginate.page + 1)"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
        <path
          d="M4.3,10.3l3.9-4C8.3,6.2,8.3,6.1,8.3,6c0-0.1,0-0.2-0.1-0.3l-3.9-4C4.2,1.7,4.2,1.7,4.1,1.7c-0.1,0-0.2,0-0.2,0.1
        C3.7,1.8,3.7,1.9,3.7,2c0,0.1,0,0.2,0.1,0.2L7.5,6L3.8,9.7C3.7,9.8,3.7,9.9,3.7,10s0,0.2,0.1,0.2s0.2,0.1,0.2,0.1
        C4.2,10.3,4.2,10.3,4.3,10.3L4.3,10.3z"
        />
      </svg>
    </button>
  </div>
</template>
