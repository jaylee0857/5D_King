<script setup lang="ts">
import { useModalStore } from "@/store/modal.store";
import { useDialogStore } from "@/store/dialog.store";
import { useUserStore } from "@/store/user.store";
import { BindEmailRequest } from "@/types/user.type";
import { validateFieldAndNotice } from "@/utils/validateField";
const modalStore = useModalStore();
const dialogStore = useDialogStore();
const userStore = useUserStore();

// 使用者輸入資料
const email = ref("");
const emailCode = ref("");
const emailCodePrefix = ref("");

// 倒數計時
const countdown = ref(0);
const timer = ref<NodeJS.Timeout | null>(null);

// ✅ 發送驗證碼
const onGetCode = async () => {
  if (!validateFieldAndNotice("email", email.value)) return;

  const success = await userStore.sendBindEmailCodeAction({
    email: email.value
  });
  if (success) {
    dialogStore.show({ title: "提示", message: ["驗證碼已發送"] });
    emailCodePrefix.value = success.data.prefix;

    emailCode.value = ""; // 清空驗證碼欄位
    countdown.value = 59;
    timer.value = setInterval(() => {
      if (countdown.value > 0) {
        countdown.value--;
      } else {
        clearInterval(timer.value!);
      }
    }, 1000);
  }
};

// ✅ 綁定信箱
const onSubmit = async () => {
  if (!validateFieldAndNotice("email", email.value)) return;
  if (!validateFieldAndNotice("verifyCode", emailCode.value)) return;
  const payload: BindEmailRequest = {
    email: email.value,
    emailCode: `${emailCodePrefix.value}-${emailCode.value}`
  };
  const success = await userStore.bindEmailAction(payload);
  console.log("emailCode", emailCode);
  if (success) {
    dialogStore.show({ title: "提示", message: ["信箱綁定成功"] });
    modalStore.closeModal();
  }
};
</script>

<template>
  <div class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button
          class="popup-close js-close"
          @click="modalStore.closeModal()"
        ></button>

        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>設定信箱</h2>
          </div>

          <div class="popup-content">
            <div class="popup-form">
              <div class="input-style mb-4">
                <label for="mail"><span>電子信箱</span></label>
                <div class="flex">
                  <div class="input mail">
                    <input
                      v-model="email"
                      type="text"
                      id="mail"
                      v-max-length="'email'"
                      placeholder="請輸入電子信箱"
                    />
                  </div>
                  <button
                    class="btn-base btn-base-xs btn-code"
                    @click="onGetCode"
                    :disabled="countdown > 0"
                  >
                    <span class="js-code">
                      {{
                        countdown > 0 ? `重新發送 ${countdown}s` : "取得驗證碼"
                      }} </span
                    ><b></b>
                  </button>
                </div>
              </div>

              <div class="input-style">
                <label for="mailCode"><span>驗證碼</span></label>
                <div class="input code">
                  <input
                    v-model="emailCode"
                    type="text"
                    id="mailCode"
                    v-max-length="'verifyCode'"
                    placeholder="6位數驗證碼"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="popup-btns">
            <button
              class="btn-base btn-blue-lg btn-submit full"
              @click="onSubmit"
            >
              <span>送出</span><b></b>
            </button>
          </div>
        </div>
      </div>

      <div class="popup-bg"><b></b></div>
    </div>

    <div class="popup-mask" data-close="false"></div>
    <button
      class="popup-close for-mobile js-close"
      @click="modalStore.closeModal()"
    ></button>
  </div>
</template>
