<script setup lang="ts">
import { useModalStore } from "@/store/modal.store"; // 🧠 Modal 管理 Store
import { useStoreWorkflow } from "@/composables/useStoreWorkflow";
import { validationRules } from "@/utils/validationRules";
const storeWorkflow = useStoreWorkflow();

const modalStore = useModalStore();
const userMail = ref("");
const errors = ref("");
const checkMail = () => {
  const validData = validationRules.email;
  switch (true) {
    case userMail.value === "":
      errors.value = validData.emptyDescription;
      return false;
    case !validData.rule.test(userMail.value):
      errors.value = validData.description;
      return false;
  }
  return true;
};
const onClickBuy = async () => {
  const isValid = checkMail();
  if (!isValid) {
    return;
  }
  storeWorkflow.onBuy({
    ...modalStore.modalData,
    email: userMail.value
  });
};
</script>

<template>
  <!-- 填寫信箱 -->
  <div id="mailPop" class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button
          class="popup-close js-close"
          @click="modalStore.closeModal()"
        ></button>
        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>填寫信箱</h2>
          </div>
          <div class="popup-content">
            <div class="popup-form">
              <p>
                <span>為寄送電子發票，</span><span>請輸入您的E-mail信箱</span>
              </p>
              <div class="input-style">
                <div class="input mail">
                  <input
                    type="text"
                    id="userMail"
                    v-model="userMail"
                    placeholder="請輸入電子信箱"
                    v-max-length="'email'"
                  />
                </div>
                <div v-if="errors !== ''" class="error">
                  {{ errors }}
                </div>
              </div>
            </div>
          </div>
          <div class="popup-btns">
            <button
              class="btn-base btn-blue-lg full js-mail-submit"
              @click="onClickBuy"
            >
              <span>確定</span><b></b>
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
