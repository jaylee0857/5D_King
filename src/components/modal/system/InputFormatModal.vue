<script setup lang="ts">
const isShow = defineModel({ default: false });
</script>

<template>
  <!-- 填寫信箱 -->
  <div id="mailPop" class="popup-wrap is-active" v-if="isShow">
    <div class="popup-center">
      <div class="popup-main">
        <button class="popup-close js-close" @click="isShow = false"></button>
        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>提示</h2>
          </div>
          <div class="popup-content">
            <div class="popup-text">
              <p>※ 7~20個英數字符號</p>
              <p>※ 不可輸入空格</p>
              <p>※ 須包含英文及數字</p>
            </div>
          </div>
        </div>
      </div>
      <div class="popup-bg"><b></b></div>
    </div>
    <div class="popup-mask" data-clear="false"></div>
    <button
      class="popup-close for-mobile js-close"
      data-clear="false"
      @click="isShow = false"
    >
      >
    </button>
  </div>
</template>
