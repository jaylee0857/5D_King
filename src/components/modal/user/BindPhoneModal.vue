<script setup lang="ts">
import { ref } from "vue";
import { useModalStore } from "@/store/modal.store";
import { useDialogStore } from "@/store/dialog.store";
import { validateFieldAndNotice } from "@/utils/validateField";
import { useUserStore } from "@/store/user.store";
const modalStore = useModalStore();
const dialogStore = useDialogStore();
const userStore = useUserStore();

// 表單資料
const countryCode = ref("886"); // 國碼
const phone = ref(""); // 手機號碼
const smsCode = ref(""); // 驗證碼
const sending = ref(false); // 防止連續點擊
const countdown = ref(0); // 倒數秒數

// 📤 發送驗證碼
const onSendCode = async () => {
  if (sending.value || countdown.value > 0) return;
  if (!validateFieldAndNotice("phone", phone.value)) return;

  sending.value = true;

  const success = await userStore.sendPhoneCodeAction({
    countryCode: countryCode.value,
    phone: phone.value
  });

  if (success) {
    dialogStore.show({ title: "提示", message: ["驗證碼已發送"] });
    smsCode.value = "";

    // ✅ 清空驗證碼欄位（若已有舊值）
    // smsCode.value = "";

    // ✅ 倒數邏輯
    countdown.value = 59;
    const timer = setInterval(() => {
      countdown.value--;
      if (countdown.value <= 0) {
        clearInterval(timer);
      }
    }, 1000);
  }

  sending.value = false;
};
// 📥 綁定手機
const onBindPhone = async () => {
  if (
    !validateFieldAndNotice("phone", phone.value) ||
    !validateFieldAndNotice("verifyCode", smsCode.value)
  )
    return;

  const success = await userStore.bindPhoneAction({
    countryCode: countryCode.value,
    phone: phone.value,
    smsCode: smsCode.value
  });

  if (success) {
    dialogStore.show({ title: "提示", message: ["手機綁定成功"] });
    modalStore.closeModal();
  }
};
</script>

<template>
  <div class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <!-- 關閉按鈕 -->
        <button class="popup-close js-close" @click="modalStore.closeModal()" />

        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>綁定手機</h2>
          </div>

          <div class="popup-content">
            <div class="popup-form m-pt0">
              <p class="text-left m-mb0">
                ※提醒：手機號碼<b class="red">設定後不可更改</b>
              </p>

              <!-- 手機號碼 -->
              <div class="input-style mb-4">
                <label for="phone"><span>手機號碼</span></label>
                <div class="flex">
                  <div class="select">
                    <select v-model="countryCode" disabled>
                      <option value="886">+886</option>
                      <option value="1">+1</option>
                    </select>
                  </div>
                  <div class="input phone">
                    <input
                      type="text"
                      id="phone"
                      v-model="phone"
                      v-max-length="'phone'"
                      placeholder="請輸入手機號碼"
                    />
                  </div>
                  <button
                    class="btn-base btn-base-xs btn-code"
                    @click="onSendCode"
                    :disabled="countdown > 0"
                  >
                    <span class="js-code">{{
                      countdown > 0 ? `重新發送 ${countdown}s` : "取得驗證碼"
                    }}</span
                    ><b></b>
                  </button>
                </div>
              </div>

              <!-- 驗證碼 -->
              <div class="input-style">
                <label for="code"><span>驗證碼</span></label>
                <div class="input code">
                  <input
                    type="text"
                    id="code"
                    v-model="smsCode"
                    v-max-length="'verifyCode'"
                    placeholder="6位數驗證碼"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- 送出按鈕 -->
          <div class="popup-btns">
            <button
              class="btn-base btn-blue-lg btn-submit full js-phone-submit"
              @click="onBindPhone"
            >
              <span>送出</span><b></b>
            </button>
          </div>
        </div>
      </div>
      <div class="popup-bg"><b></b></div>
    </div>
    <div class="popup-mask" data-close="false" />
    <button
      class="popup-close for-mobile js-close"
      @click="modalStore.closeModal()"
    />
  </div>
</template>

<style scoped>
/* 若有額外樣式需求可於此補上 */
</style>
