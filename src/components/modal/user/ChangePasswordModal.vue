<script setup lang="ts">
import { ref } from "vue";
import { useModalStore } from "@/store/modal.store";
import { useDialogStore } from "@/store/dialog.store"; // ✅ 引入 dialog store
import { useUserStore } from "@/store/user.store"; // ✅ 引入 user store
import { validateFieldAndNotice } from "@/utils/validateField";

const modalStore = useModalStore();
const dialogStore = useDialogStore(); // ✅ 初始化 dialog store
const userStore = useUserStore();
// 密碼欄位資料
const oldPassword = ref("");
const newPassword = ref("");
const confirmPassword = ref("");
// 控制顯示密碼狀態（true = 顯示為明文）
const showOldPassword = ref(false);
const showNewPassword = ref(false);
const showConfirmPassword = ref(false);

// 切換密碼顯示狀態
const togglePassword = (target: "old" | "new" | "confirm") => {
  if (target === "old") showOldPassword.value = !showOldPassword.value;
  if (target === "new") showNewPassword.value = !showNewPassword.value;
  if (target === "confirm")
    showConfirmPassword.value = !showConfirmPassword.value;
};
// ✅ 驗證新密碼格式（長度與內容）
const isPasswordValid = (password: string): boolean => {
  const rule = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d\S]{7,20}$/;
  return rule.test(password);
};

// 表單送出事件
const onSubmit = async () => {
  if (!validateFieldAndNotice("password", oldPassword.value)) return;
  if (!validateFieldAndNotice("password", newPassword.value)) return;
  if (!validateFieldAndNotice("password", confirmPassword.value)) return;
  if (!oldPassword.value || !newPassword.value || !confirmPassword.value) {
    dialogStore.show({ title: "提示", message: ["請完整填寫所有欄位"] });
    return;
  }

  if (newPassword.value !== confirmPassword.value) {
    dialogStore.show({ title: "提示", message: ["新密碼與確認密碼不一致"] });
    return;
  }

  if (!isPasswordValid(newPassword.value)) {
    dialogStore.show({
      title: "提示",
      message: ["新密碼需為 7~20 碼英數混合"]
    });
    return;
  }

  // 🔗 串接 Pinia store 方法
  const success = await userStore.updatePasswordAction({
    oldPassword: oldPassword.value,
    newPassword: newPassword.value
  });

  if (success) {
    modalStore.closeModal();
    await userStore.onLogout(); // 先登出
    dialogStore.show({
      title: "提示",
      message: ["密碼已變更", "請使用新密碼登入"]
    });
  }
};
</script>

<template>
  <div class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button class="popup-close js-close" @click="modalStore.closeModal()" />

        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>變更密碼</h2>
          </div>

          <div class="popup-content">
            <div class="popup-form">
              <!-- 原密碼 -->
              <div class="input-style">
                <label for="oldPassword">
                  <span>原密碼</span>
                  <div class="icon-info">
                    <button />
                    <div class="login-tips">
                      <p>※ 7~20個英數字符號</p>
                      <p>※ 不可輸入空格</p>
                      <p>※ 須包含英文及數字</p>
                    </div>
                  </div>
                </label>
                <div class="input password pw1">
                  <input
                    :type="showOldPassword ? 'text' : 'password'"
                    id="oldPassword"
                    v-model="oldPassword"
                    v-max-length="'password'"
                    placeholder="7~20個英數字"
                  />
                  <button
                    class="btn-eye"
                    :class="{ 'is-on': showOldPassword }"
                    @click="togglePassword('old')"
                  />
                </div>
              </div>

              <!-- 新密碼 -->
              <div class="input-style">
                <label for="newPassword"><span>新密碼</span></label>
                <div class="input password pw2">
                  <input
                    :type="showNewPassword ? 'text' : 'password'"
                    id="newPassword"
                    v-model="newPassword"
                    v-max-length="'password'"
                    placeholder="7~20個英數字"
                  />
                  <button
                    class="btn-eye"
                    :class="{ 'is-on': showNewPassword }"
                    @click="togglePassword('new')"
                  />
                </div>
              </div>

              <!-- 確認新密碼 -->
              <div class="input-style">
                <label for="confirmPassword"><span>確認新密碼</span></label>
                <div class="input password pw3">
                  <input
                    :type="showConfirmPassword ? 'text' : 'password'"
                    id="confirmPassword"
                    v-model="confirmPassword"
                    v-max-length="'password'"
                    placeholder="7~20個英數字"
                  />
                  <button
                    class="btn-eye"
                    :class="{ 'is-on': showConfirmPassword }"
                    @click="togglePassword('confirm')"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="popup-btns">
            <button
              class="btn-base btn-blue-lg btn-submit full js-pw-submit"
              @click="onSubmit"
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
    />
  </div>
</template>

<style scoped>
/* 若有樣式需求可補上 */
</style>
