<script setup lang="ts">
import { useCountdownTimer } from "@/composables/useCountdownTimer";
import { thousandSeparator } from "@/utils/ThousandSeparator";

// 呼叫 composable 傳入倒數目標時間
// 接收父層 props
const props = defineProps({
  itemName: String,
  imgSrc: String, // 圖片路徑
  price: Number, // 價格
  time: String, // 可選時間字串
  remark: String, // 顯示加碼
  effectiveTime: String, // 倒數目標時間
  enable: Boolean,
  disableReason: String
});
const effectiveTime = ref(props.effectiveTime); // ✅ 用 ref 包起來
const { countdownText } = useCountdownTimer(effectiveTime);
</script>

<template>
  <div class="swiper-slide" style="margin-right: 8px">
    <label class="gift-item js-pay">
      <!-- 顯示加碼標籤 -->
      <div v-if="remark" class="gift-label">
        <span
          ><strong>{{ remark }}</strong
          >加碼</span
        >
      </div>
      <!-- 倒數時間 -->
      <time datetime="" class="gift-time">{{ countdownText }}</time>
      <!-- 禮物圖片 -->
      <figure class="gift-img">
        <img :src="imgSrc" />
      </figure>
      <!-- 禮物價格 -->
      <div class="gift-price">
        NT. <span class="formatNum">{{ thousandSeparator(price) }}</span>
      </div>
      <div class="gift-item-disable" v-if="enable">
        <div>{{ disableReason }}</div>
      </div>
    </label>
  </div>
</template>

<style scoped></style>
