<script setup lang="ts">
import InputFormat from "@/components/modal/system/InputFormatModal.vue";
import { ChangePassword } from "@/apis/user.api";
import { ChangePasswordRequest } from "@/types/user.type";
import { useModalStore } from "@/store/modal.store";
import { useForgetPasswordStore } from "@/store/user.store";
import { useDialogStore } from "@/store/dialog.store";
const dialogStore = useDialogStore();
const { forgetPasswordToken } = useForgetPasswordStore();
const showPassword = ref(false); // 控制密碼欄位
const modalStore = useModalStore();

const isInputFormat = ref(false);
const showInputFormat = () => {
  isInputFormat.value = true;
};
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const showConfirmPassword = ref(false); // 控制確認密碼欄位
const toggleConfirmVisibility = () => {
  showConfirmPassword.value = !showConfirmPassword.value;
};
const form = ref({
  password: "",
  confirmPassword: ""
});
const errors = ref({
  password: "",
  confirmPassword: ""
});

// 驗證密碼格式：7~20位英數，不能有空格，且要有英文字母與數字
const isValidPassword = (pw: string) => {
  const lengthValid = pw.length >= 7 && pw.length <= 20;
  const hasLetter = /[A-Za-z]/.test(pw);
  const hasNumber = /[0-9]/.test(pw);
  const noSpaces = !/\s/.test(pw);
  return lengthValid && hasLetter && hasNumber && noSpaces;
};

// 驗證整個表單
const validateForm = () => {
  let valid = true;
  errors.value = {
    password: "",
    confirmPassword: ""
  };

  if (!form.value.password) {
    errors.value.password = "請輸入密碼";
    valid = false;
  } else if (!isValidPassword(form.value.password)) {
    errors.value.password = "輸入格式有誤";
    valid = false;
  }

  if (!form.value.confirmPassword) {
    errors.value.confirmPassword = "請再輸入一次密碼";
    valid = false;
  } else if (form.value.password !== form.value.confirmPassword) {
    errors.value.confirmPassword = "確認密碼與密碼不符";
    valid = false;
  }

  return valid;
};

// 提交密碼變更
const fetchForgetPassword = async () => {
  if (!validateForm()) return;
  const token = forgetPasswordToken;
  console.log("新密碼成功取得token", token);
  const payload: ChangePasswordRequest = {
    password: form.value.password,
    token: token.token
  };
  const res = await ChangePassword(payload);
  console.log("修改密碼", res);

  if (res.errorCode === 0) {
    modalStore.closeModal();
    dialogStore.show({
      title: "設定新密碼",
      message: ["密碼已變更，請使用新密碼登入"]
    });
  }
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
            <h2>設定新密碼</h2>
          </div>
          <div class="popup-content">
            <div class="login-form">
              <div class="input-style">
                <label for="newPW1">
                  <span>新密碼</span>
                  <div class="icon-info" @click="showInputFormat">
                    <button class="js-infopop"></button>
                    <div class="login-tips">
                      <p>※ 7~20個英數字符號</p>
                      <p>※ 不可輸入空格</p>
                      <p>※ 須包含英文及數字</p>
                    </div>
                  </div>
                </label>
                <div class="input password pw1">
                  <input
                    :type="showPassword ? 'text' : 'password'"
                    class="js-password"
                    placeholder="7~20個英數字"
                    v-model="form.password"
                  />
                  <button
                    class="btn-eye"
                    :class="{ 'is-on': showPassword }"
                    @click="togglePasswordVisibility"
                  ></button>
                </div>
                <p v-if="errors.password" class="error">
                  {{ errors.password }}
                </p>
              </div>
              <div class="input-style">
                <label for="newPW2">
                  <span>確認新密碼</span>
                </label>
                <div class="input password pw2">
                  <input
                    :type="showConfirmPassword ? 'text' : 'password'"
                    class="js-password"
                    placeholder="7~20個英數字"
                    v-model="form.confirmPassword"
                  />
                  <button
                    class="btn-eye"
                    :class="{ 'is-on': showConfirmPassword }"
                    @click="toggleConfirmVisibility"
                  ></button>
                </div>
                <p v-if="errors.confirmPassword" class="error">
                  {{ errors.confirmPassword }}
                </p>
              </div>
            </div>
          </div>
          <div class="popup-btns">
            <button
              class="btn-base btn-blue-lg btn-submit full js-verify-newPW"
              @click="fetchForgetPassword"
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
  <InputFormat v-model="isInputFormat" />
</template>
