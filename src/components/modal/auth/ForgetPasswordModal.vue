<script setup lang="ts">
import {
  ForgetPasswordSendCodeModel,
  ForgotPasswordModel
} from "@/models/user.model";
import { ForgetPasswordSendCode, ForgetPassword } from "@/apis/user.api";
import {
  useForgetPasswordSMSAdapter,
  useForgetPasswordAdapter
} from "@/adapters/user.adapter";
import type { ForgetPasswordSendCodeRequest } from "@/types/user.type";
import { storeToRefs } from "pinia";
import { useModalStore } from "@/store/modal.store";
import { useForgetPasswordStore } from "@/store/user.store";
import { useReciprocal } from "@/composables/useReciprocal";
import { validationRules } from "@/utils/validationRules";
import { useDialogStore } from "@/store/dialog.store";
//忘記密碼取得的Token
const forgetPasswordStore = useForgetPasswordStore();
const { forgetPasswordToken } = storeToRefs(forgetPasswordStore);

const modalStore = useModalStore();
const dialogStore = useDialogStore();
const countdown = useReciprocal(60);

//忘記密碼彈窗開關
const openForgetPassword = defineModel<boolean>();
const isSendSMS = ref(false);
const errors = ref({
  account: "",
  phone: "",
  code: ""
});

const closeForgetPassword = () => {
  openForgetPassword.value = false;
};

//獲得驗證碼格式
const forgetPasswordState = ref<ForgetPasswordSendCodeModel>({
  prefix: "",
  code: "",
  expireAt: "",
  refreshTime: 0
});
//請求SMS CODE驗證碼格式
const forgetPasswordSendCodeState: ForgetPasswordSendCodeRequest = reactive({
  account: "",
  countryCode: "",
  phone: ""
});
//簡訊6位數驗證碼
const verificationCode = ref(null);
const prefixToCountryMap: Record<string, string> = {
  "886": "TW",
  "1": "US",
  "81": "JP",
  "82": "KR",
  "852": "HK",
  "86": "CN"
};
const checkValidation = (fields: Array<"account" | "phone" | "code">) => {
  let isValid = true;

  if (fields.includes("account")) {
    if (forgetPasswordSendCodeState.account === "") {
      errors.value.account = validationRules.account.emptyDescription;
      isValid = false;
    } else if (
      !validationRules.account.rule.test(forgetPasswordSendCodeState.account)
    ) {
      errors.value.account = validationRules.account.description;
      isValid = false;
    } else {
      errors.value.account = "";
    }
  }

  if (fields.includes("phone")) {
    if (forgetPasswordSendCodeState.phone === "") {
      errors.value.phone = validationRules.phone.emptyDescription;
      isValid = false;
    } else if (
      !validationRules.phone.rule.test(forgetPasswordSendCodeState.phone)
    ) {
      errors.value.phone = validationRules.phone.description;
      isValid = false;
    } else {
      errors.value.phone = "";
    }
  }

  if (fields.includes("code")) {
    if (verificationCode.value === "") {
      errors.value.code = validationRules.verifyCode.emptyDescription;
      isValid = false;
    } else if (!validationRules.verifyCode.rule.test(verificationCode.value)) {
      errors.value.code = validationRules.verifyCode.description;
      isValid = false;
    } else {
      errors.value.code = "";
    }
  }

  return isValid;
};
const fetchForgetPasswordSendCode = async () => {
  if (!checkValidation(["account", "phone"])) return;
  const country =
    prefixToCountryMap[forgetPasswordSendCodeState.countryCode] || "UNKNOWN";
  const payload: ForgetPasswordSendCodeRequest = {
    ...forgetPasswordSendCodeState,
    countryCode: country
  };
  console.log(payload);
  const { data, errorCode, errorMessage } =
    await ForgetPasswordSendCode(payload);
  if (errorCode === 0) {
    countdown.start();
    isSendSMS.value = true;
    forgetPasswordState.value = useForgetPasswordSMSAdapter.adapt(data);
    console.log("驗證碼送出結果", forgetPasswordState.value);
  } else {
    dialogStore.show({ title: "錯誤", message: [errorMessage] });
  }
};

const fetchForgetPassword = async () => {
  if (!checkValidation(["account", "phone", "code"])) return;

  const country =
    prefixToCountryMap[forgetPasswordSendCodeState.countryCode] || "UNKNOWN";
  const payload: ForgotPasswordModel = {
    account: forgetPasswordSendCodeState.account,
    countryCode: country,
    phone: forgetPasswordSendCodeState.phone,
    smsCode: `${forgetPasswordState.value.prefix}-${verificationCode.value}`
  };
  const res = await ForgetPassword(payload);
  if (res.errorCode !== 0) {
    dialogStore.show({ title: "錯誤", message: [res.errorMessage] });
    return;
  }
  const fetchForgetPasswordToken = useForgetPasswordAdapter.adapt(res.data);
  forgetPasswordToken.value = fetchForgetPasswordToken;
  console.log(forgetPasswordToken, " forgetPasswordStore.forgetPasswordToken");

  if (forgetPasswordToken) {
    modalStore.openModal("auth/NewPasswordModal");
    closeForgetPassword();
  }
  console.log("6位數密碼", forgetPasswordToken);
};
</script>

<template>
  <div id="forgetPop" class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button
          class="popup-close js-close"
          @click="modalStore.closeModal()"
        ></button>
        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>忘記密碼</h2>
          </div>
          <div class="popup-content">
            <div class="login-form">
              <div class="input-style">
                <label for="account2">
                  <span>會員帳號</span>
                </label>
                <div class="input account">
                  <input
                    type="text"
                    id="account2"
                    placeholder="5~20個英數字"
                    v-model="forgetPasswordSendCodeState.account"
                  />
                </div>
                <div class="error" v-if="errors.account !== ''">
                  {{ errors.account }}
                </div>
              </div>
              <div class="input-style mb-4">
                <label for="phone">
                  <span>手機號碼</span>
                </label>
                <div class="flex">
                  <div class="select">
                    <select
                      v-model="forgetPasswordSendCodeState.countryCode"
                      name=""
                      id=""
                    >
                      <option value="886">+886</option>
                      <!-- <option value="1">+1</option> -->
                    </select>
                  </div>
                  <div class="input phone">
                    <input
                      type="text"
                      id="phone"
                      placeholder="請輸入手機號碼"
                      v-model="forgetPasswordSendCodeState.phone"
                    />
                  </div>
                  <button
                    v-if="countdown.isRunning.value"
                    :disable="countdown.isRunning.value"
                    class="btn-base btn-base-xs btn-code btn-disabled"
                  >
                    <span class="js-code"
                      >重新發送 {{ countdown.seconds }}s</span
                    ><b></b>
                  </button>
                  <button
                    v-else
                    class="btn-base btn-base-xs btn-code"
                    @click="fetchForgetPasswordSendCode"
                  >
                    <span class="js-code">{{
                      isSendSMS ? "重新發送" : "取得驗證碼"
                    }}</span
                    ><b></b>
                  </button>
                  <div class="error" v-if="errors.phone !== ''">
                    {{ errors.phone }}
                  </div>
                </div>
              </div>
              <div class="input-style">
                <label for="code">
                  <span>驗證碼</span>
                </label>
                <div class="input code">
                  <input
                    type="text"
                    id="code"
                    placeholder="6位數驗證碼"
                    v-model="verificationCode"
                  />
                </div>
                <div class="error" v-if="errors.code !== ''">
                  {{ errors.code }}
                </div>
              </div>
            </div>
          </div>
          <div class="popup-btns">
            <button
              class="btn-base btn-blue-lg btn-submit full js-verify-fgpw"
              @click="fetchForgetPassword"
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
