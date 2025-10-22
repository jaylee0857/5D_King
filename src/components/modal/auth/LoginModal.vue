<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { useUserStore } from "@/store/user.store";
import { useModalStore } from "@/store/modal.store";
import { useQuasar } from "quasar"; // 引入 Quasar 插件
import localStorage from "store2";
import { useDialogStore } from "@/store/dialog.store";
const dialogStore = useDialogStore();

const modalStore = useModalStore();
const userStore = useUserStore();
interface State {
  account: string;
  password: string;
}

const state: State = reactive({
  account: "",
  password: ""
});

const isRememberAccount = ref(false); // 記住帳號的狀態

const $q = useQuasar(); // 取得 Quasar 實例
const onLogin = async () => {
  $q.loading.show();
  const isLogin = await userStore.onLogin({
    account: state.account,
    password: state.password
  });
  $q.loading.hide();
  if (isLogin) {
    await userStore.refreshUserState();
    modalStore.closeModal();
  }
  console.log(isLogin);
};

const openForgetPassword = () => {
  modalStore.openModal("auth/ForgetPasswordModal");
};
const socialButtons = ref([
  "btn-apple.png",
  "btn-google.png",
  "btn-line.png",
  "btn-facebook.png"
]);

// 追蹤密碼可視狀態
const isPasswordVisible = ref(false);

// 切換密碼可視狀態
const togglePasswordVisibility = () => {
  isPasswordVisible.value = !isPasswordVisible.value;
};

// 驗證的錯誤訊息
const errors = reactive({
  account: "",
  password: ""
});

// 驗證規則定義
const rules = {
  account: {
    required: "欄位不得為空",
    pattern: /^[a-zA-Z0-9]{5,20}$/,
    patternMsg: "輸入格式有誤"
  },
  password: {
    required: "欄位不得為空",
    pattern: /^[a-zA-Z0-9]{7,20}$/,
    patternMsg: "輸入格式有誤"
  }
};

// 通用驗證函式
const validateField = (field) => {
  const value = state[field];
  const rule = rules[field];

  // 為空時錯誤
  if (!value) {
    errors[field] = rule.required;
  } else if (!rule.pattern.test(value)) {
    // 格式錯誤
    errors[field] = rule.patternMsg;
  } else {
    // 通過驗證
    errors[field] = "";
  }
};
// 驗證整個表單
const validateForm = () => {
  let isValid = true;

  for (const field in state) {
    validateField(field);
    if (errors[field]) isValid = false;
  }

  return isValid;
};
const submit = () => {
  if (!navigator.onLine) {
    dialogStore.show({
      title: "提示",
      message: ["請確認您的網路是否正常"]
    });
    return;
  }
  if (!validateForm()) return; // 驗證失敗就中斷
  onLogin(); // 驗證通過才執行登入
  // 若有勾選記住帳號
  if (isRememberAccount.value) {
    localStorage.set("rememberAccount", state.account);
  }
  console.log("送出的登入資料:", {
    account: state.account,
    password: state.password
  });
};

const onInputRememberAccount = () => {
  const rememberAccount = localStorage.get("rememberAccount");
  isRememberAccount.value = rememberAccount ? true : false;
  if (rememberAccount) {
    state.account = rememberAccount;
  }
};

const init = () => {
  onInputRememberAccount();
};

init();
</script>

<template>
  <div id="loginPop" class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button
          class="popup-close js-close"
          @click="modalStore.closeModal()"
        ></button>
        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>會員登入</h2>
          </div>
          <div class="popup-content">
            <div class="popup-content">
              <div class="login-scoial">
                <button v-for="(btn, index) in socialButtons" :key="index">
                  <img :src="getImageUrl(btn)" />
                </button>
              </div>
              <div class="login-form">
                <div class="input-style">
                  <label for="account">
                    <span>會員帳號</span>
                  </label>
                  <div class="input account">
                    <input
                      v-model="state.account"
                      type="text"
                      id="account"
                      placeholder="5~20個英數字"
                    />
                  </div>
                  <p v-if="errors.account" class="error">
                    {{ errors.account }}
                  </p>
                </div>
                <div class="input-style">
                  <label for="password">
                    <span>會員密碼</span>
                    <div class="icon-info">
                      <button class="js-infopop"></button>
                      <div class="login-tips">
                        <p>※ 7~20個英數字符號</p>
                        <p>※ 不可輸入空格</p>
                        <p>※ 須包含英文及數字</p>
                      </div>
                    </div>
                  </label>
                  <div class="input password">
                    <input
                      :type="isPasswordVisible ? 'text' : 'password'"
                      id="password"
                      class="js-password"
                      placeholder="7~20個英數字"
                      v-model="state.password"
                    />
                    <button
                      class="btn-eye"
                      :class="{ 'is-on': isPasswordVisible }"
                      @click="togglePasswordVisibility"
                    ></button>
                  </div>
                  <p v-if="errors.password" class="error">
                    {{ errors.password }}
                  </p>
                  <button
                    class="btn-forgot js-fogotpw"
                    @click="openForgetPassword"
                  >
                    忘記密碼
                  </button>
                </div>
              </div>
              <div class="popup-tips left">
                <input
                  type="checkbox"
                  id="remeber"
                  v-model="isRememberAccount"
                />
                <label for="remeber">記住我的帳號</label>
              </div>
            </div>
            <div class="popup-btns">
              <button
                class="btn-base btn-blue-lg btn-submit full js-verify-login"
                @click="submit"
              >
                <span>登入</span><b></b>
              </button>
            </div>
          </div>
        </div>
        <div class="popup-bg"><b></b></div>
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
