<script setup lang="ts">
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import MemberNav from "@/components/pages/_member/MemberNav.vue";
import { getImageUrl } from "@/utils/getImageUrl";
import { useUserStore } from "@/store/user.store";
import { useModalStore } from "@/store/modal.store";
import { useDialogStore } from "@/store/dialog.store";
import { maskEmail } from "@/utils/stringHandle";
import { thousandSeparator } from "@/utils/ThousandSeparator";

const modalStore = useModalStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const userData = computed(() => userStore.state.userData);

const today = new Date();
const full18Date = new Date(
  today.getFullYear() - 18,
  today.getMonth(),
  today.getDate()
); // 當天滿 18 歲的日期

const isBirthFormVisible = ref(false);
const selectedYear = ref("");
const selectedMonth = ref("");
const selectedDay = ref("");

const years = Array.from(
  { length: full18Date.getFullYear() - 1900 + 1 },
  (_, i) => (full18Date.getFullYear() - i).toString()
);
const months = Array.from({ length: 12 }, (_, i) => (i + 1).toString());

const days = computed(() => {
  const year = parseInt(selectedYear.value);
  const month = parseInt(selectedMonth.value);
  if (!year || !month) return [];
  const totalDays = new Date(year, month, 0).getDate();
  return Array.from({ length: totalDays }, (_, i) => (i + 1).toString());
});

const isConfirmDisabled = computed(() => {
  return !selectedYear.value || !selectedMonth.value || !selectedDay.value;
});

const openbirthForm = () => {
  isBirthFormVisible.value = true;
};

const cancelForm = () => {
  selectedYear.value = "";
  selectedMonth.value = "";
  selectedDay.value = "";
  isBirthFormVisible.value = false;
};

// 🧠 自動修正日期不合法或未滿 18 歲
const validateSelectedDate = () => {
  const y = parseInt(selectedYear.value);
  const m = parseInt(selectedMonth.value);
  const d = parseInt(selectedDay.value);
  if (!y || !m || !d) return;

  const selected = new Date(y, m - 1, d);
  const maxDay = new Date(y, m, 0).getDate();

  // 若選擇的日大於當月最大天數，自動修正
  if (d > maxDay) selectedDay.value = maxDay.toString();

  // 若選擇日期 > 滿 18 歲日期，修正為滿 18 歲當天
  if (selected > full18Date) {
    selectedYear.value = full18Date.getFullYear().toString();
    selectedMonth.value = (full18Date.getMonth() + 1).toString();
    selectedDay.value = full18Date.getDate().toString();
  }
};

// ✅ 加入年月日一起監聽（可放在 validateSelectedDate 後）
watch([selectedYear, selectedMonth, selectedDay], () => {
  validateSelectedDate();
});
// 手機號碼顯示格式
const maskPhoneNumber = (phone: string): string => {
  if (!phone) return "";
  const len = phone.length;
  if (len >= 10) {
    return phone.slice(0, 4) + "***" + phone.slice(-3);
  } else {
    return phone.slice(0, 2) + "***" + phone.slice(-3);
  }
};
const newPhone = maskPhoneNumber(userStore.state.userData.phone);

const confirmDate = async () => {
  const y = selectedYear.value;
  const m = selectedMonth.value.padStart(2, "0");
  const d = selectedDay.value.padStart(2, "0");
  const birthday = `${y}/${m}/${d}`;

  const success = await userStore.updateBirthdayAction({
    birthday: birthday
  });
  if (success) {
    dialogStore.show({ title: "提示", message: ["生日設定完成"] });
    isBirthFormVisible.value = false;
  }
};
</script>

<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-member.png"
      imgMobile="title-member-m.png"
    />
    <MemberNav />
    <div class="container-frame frame-style">
      <div class="container-bg">
        <div class="personal-wrap">
          <div class="personal-info">
            <figure>
              <img :src="getImageUrl('auth-img.png')" />
              <span>
                <img :src="getImageUrl('vip-0.png')" />
              </span>
            </figure>
            <ul>
              <li>
                <img :src="getImageUrl('icon-lv.png')" />
                <p>LV{{ userStore.state.userData.level }}</p>
              </li>
              <li>
                <img :src="getImageUrl('coins.png')" />
                <p>
                  <span class="formatNum">{{
                    thousandSeparator(userStore.state.userData.gameCoin)
                  }}</span>
                </p>
              </li>
            </ul>
          </div>
          <div class="hr-dashed"></div>
          <div class="personal-list">
            <div class="personal-item">
              <label>暱稱</label>
              <hgroup>
                <p>{{ userData.playerName }}</p>
                <button
                  v-if="userData.renameTimes === 0"
                  @click="modalStore.openModal('user/ChangeNicknameModal')"
                  class="btn-base btn-base-xs btn-set js-name-btn"
                >
                  <span>更名</span><b></b>
                </button>
                <span class="tips">等級1 解鎖修改暱稱</span>
              </hgroup>
            </div>
            <div class="personal-item">
              <label>電子信箱</label>
              <hgroup>
                <p>{{ userData.email ? maskEmail(userData.email) : "" }}</p>
                <button
                  @click="modalStore.openModal('user/SetEmailModal')"
                  class="btn-base btn-base-xs btn-set js-mail-btn"
                >
                  <span>{{ userData.email ? "變更" : "設定" }}</span
                  ><b></b>
                </button>
              </hgroup>
            </div>
            <div class="personal-item">
              <label>ID</label>
              <hgroup>
                <p>{{ userData.playerUID }}</p>
              </hgroup>
            </div>
            <div class="personal-item">
              <label>變更密碼</label>
              <hgroup>
                <button
                  @click="modalStore.openModal('user/ChangePasswordModal')"
                  class="btn-base btn-base-xs btn-set js-pw-btn"
                >
                  <span>變更</span><b></b>
                </button>
              </hgroup>
            </div>
            <div class="personal-item">
              <label>手機號碼</label>
              <p v-if="userData.phone">
                {{ newPhone }}
              </p>
              <hgroup v-else>
                <button
                  @click="modalStore.openModal('user/BindPhoneModal')"
                  class="btn-base btn-base-xs btn-set js-phone-btn"
                >
                  <span>設定</span><b></b>
                </button>
                <span class="promot">綁定送5,000金幣</span>
              </hgroup>
            </div>
            <div class="personal-item">
              <label>生日</label>
              <hgroup>
                <div class="birth-wrap">
                  <!-- 顯示生日 -->
                  <p id="userBirthday">{{ userData.birthday }}</p>

                  <!-- 若生日尚未設定 + 尚未顯示設定表單，顯示「設定」按鈕 -->
                  <button
                    class="btn-base btn-base-xs btn-set js-birth-btn"
                    @click="openbirthForm"
                    v-if="!userData.birthday && !isBirthFormVisible"
                  >
                    <span>設定</span><b></b>
                  </button>

                  <!-- 表單區塊 -->
                  <div
                    class="birth-form"
                    :class="{ 'is-active': isBirthFormVisible }"
                  >
                    <div class="input-style">
                      <div class="flex">
                        <!-- 年份 -->
                        <div class="select year">
                          <select v-model="selectedYear">
                            <option value="">年</option>
                            <option v-for="y in years" :key="y" :value="y">
                              {{ y }}
                            </option>
                          </select>
                        </div>

                        <!-- 月份 -->
                        <div class="select month">
                          <select v-model="selectedMonth">
                            <option value="">月</option>
                            <option v-for="m in months" :key="m" :value="m">
                              {{ m }}
                            </option>
                          </select>
                        </div>

                        <!-- 日期 -->
                        <div class="select day">
                          <select v-model="selectedDay">
                            <option value="">日</option>
                            <option v-for="d in days" :key="d" :value="d">
                              {{ d }}
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <!-- 按鈕區 -->
                    <div class="btns">
                      <button
                        class="btn-base btn-base-xs js-birth-cancel"
                        @click="cancelForm"
                      >
                        <span>取消</span><b></b>
                      </button>
                      <button
                        class="btn-base btn-base-xs js-birth-confirm"
                        :disabled="isConfirmDisabled"
                        @click="confirmDate"
                      >
                        <span>確定</span><b></b>
                      </button>
                    </div>
                  </div>
                </div>
                <span class="tips"
                  >會員資料為活動獎勵派送依據，請確實填寫。</span
                >
              </hgroup>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
