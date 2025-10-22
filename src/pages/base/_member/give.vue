<script setup lang="ts">
import { onBeforeRouteLeave } from "vue-router";
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import MemberNav from "@/components/pages/_member/MemberNav.vue";

import { useUserStore } from "@/store/user.store";
import { useModalStore } from "@/store/modal.store";
import { useDialogStore } from "@/store/dialog.store";
import { useEventBusStore } from "@/store/eventBus.store";
import { thousandSeparator } from "@/utils/ThousandSeparator";

import { getGiftQuota } from "@/apis/transaction.api";
import { getPlayerInfoByName, getFavoritePlayerList } from "@/apis/user.api";

import { GiftQuotaAdapterService } from "@/adapters/transaction.adapter";
import { FavoritePlayerAdapterService } from "@/adapters/user.adapter";

import { validateFieldAndNotice } from "@/utils/validateField";

import type { PlayerInfoByNameResponse } from "@/types/user.type";
import type { GiftQuotaModel } from "@/models/transaction.model";
import { FavoritePlayerModel } from "@/models/user.model";
import { useQuasar } from "quasar";
import { getImageUrl } from "@/utils/getImageUrl";

const OPEN_GIVE_LEVEL = 50; // 贈禮功能開放等級
const CAN_USE_GIFT = 1; // 贈禮功能開放等級
const userStore = useUserStore();
const userData = userStore.state.userData;

const $q = useQuasar();
const modalStore = useModalStore();
const dialogStore = useDialogStore();
const eventBus = useEventBusStore();
const playerName = ref(""); // 輸入的暱稱
const giftAmount = ref<string>(""); // 金幣輸入框
const coinsInput = ref<HTMLInputElement | null>(null); // input DOM
const playerInfo = ref<PlayerInfoByNameResponse | null>(null);
const showSuggestion = ref(false); // 是否顯示暱稱建議
const favoriteList = ref<FavoritePlayerModel[]>([]); // 常用名單列表
const isAddToFavorite = ref(false); // 預設沒勾選
const fetchPlayerInfoBtn = ref(true);

const giftQuota = ref<GiftQuotaModel>(); // 贈禮配額
const fetchPlayerInfo = async () => {
  console.log("測試");
  $q.loading.show();
  const isValid = validateFieldAndNotice("giveName", playerName.value);
  $q.loading.hide();
  if (!isValid) {
    playerName.value = "";
    return;
  }

  const res = await getPlayerInfoByName(playerName.value);
  if (res.errorCode === 0) {
    playerInfo.value = res.data;
    if (res.data.playerName === userData.playerName) {
      dialogStore.show({
        title: "提示",
        message: ["無法贈禮給自己，重新選擇贈禮對象"]
      });

      return;
    }
    if (res.data.level < CAN_USE_GIFT) {
      dialogStore.show({
        title: "提示",
        message: ["玩家未達等級1，無法接受贈禮"]
      });

      // return;
    }
    fetchPlayerInfoBtn.value = false;
  } else {
    playerInfo.value = null;
    dialogStore.show({
      title: "提示",
      message: [res.errorMessage || "系統繁忙，請重新嘗試"]
    });
  }
  showSuggestion.value = true;
  $q.loading.hide();
};
const fetchFavoriteList = async () => {
  const res = await getFavoritePlayerList();
  if (res.errorCode === 0) {
    favoriteList.value = FavoritePlayerAdapterService.adaptMany(res.data);
  } else {
    dialogStore.show({
      title: "錯誤",
      message: [res.errorMessage || "取得常用名單失敗"]
    });
  }
};
const selectSuggestion = () => {
  playerName.value = playerInfo.value?.playerName || "";
  showSuggestion.value = false;
};
const clearInput = () => {
  playerName.value = "";
  fetchPlayerInfoBtn.value = true;
  showSuggestion.value = false;
  giftAmount.value = "";
};

const fetchGiftQuota = async () => {
  const res = await getGiftQuota();
  if (res.errorCode === 0) {
    giftQuota.value = GiftQuotaAdapterService.adapt(res.data); // 或測試假資料
  } else {
    console.warn("❌ 取得送禮配額失敗", res.errorMessage);
  }
};
const feeRate = 0.01;

const feeAmount = computed(() => {
  const amount = parseInt(giftAmount.value || "0");
  if (isNaN(amount) || amount <= 0) return 0;
  const fee = Math.ceil(amount * feeRate);
  return fee < 1 ? 1 : fee;
});

const totalAmount = computed(() => {
  const amount = parseInt(giftAmount.value || "0");
  return isNaN(amount) ? 0 : amount + feeAmount.value;
});
const onSendGift = () => {
  console.log(Number(giftAmount.value));
  console.log(giftQuota.value?.playerSendSafeGameCoin > totalAmount.value);
  console.log(playerInfo.value);
  if (!playerInfo.value) {
    dialogStore.show({
      title: "提示",
      message: ["輸入暱稱後,請搜尋贈禮對象"]
    });
    return;
  }
  if (!playerName.value) {
    dialogStore.show({ title: "提示", message: ["請輸入贈禮對象"] });
    return;
  }

  if (playerName.value === userData.playerName) {
    dialogStore.show({
      title: "提示",
      message: ["無法贈禮給自己，重新選擇贈禮對象"]
    });

    return;
  }

  if (!giftAmount.value) {
    dialogStore.show({ title: "提示", message: ["請輸入贈禮金額"] });
    return;
  }
  if (playerInfo.value?.level < CAN_USE_GIFT) {
    dialogStore.show({
      title: "提示",
      message: ["玩家未達等級1，無法接受贈禮"]
    });

    return;
  }
  if (playerInfo.value.playerName !== playerName.value) {
    dialogStore.show({
      title: "提示",
      message: ["請重新搜尋贈禮對象"]
    });
    return;
  }
  modalStore.openModal("user/GiftConfirmModal", {
    ...playerInfo.value, // ✅ 傳入整份玩家資料展開
    amount: Number(coinsInput.value?.value || 0),
    isAddToFavorite: isAddToFavorite.value,
    fetchGiftQuota: fetchGiftQuota,
    fetchFavoriteList: fetchFavoriteList
  });

  console.log("送出贈禮給：", playerName.value, "金額：", giftAmount.value);
};
watch(giftAmount, (val) => {
  const quota = giftQuota.value?.playerSendSafeGameCoin ?? 0;
  const num = Number(val);

  if (num > quota) {
    dialogStore.show({
      title: "提示",
      message: ["金額超過可贈禮金額上限"],
      confirmText: "確認"
    });
    giftAmount.value = quota.toString();
    coinsInput.value?.blur();
  }
});
const onInputChange = () => {
  if (playerName.value === "") {
    fetchPlayerInfoBtn.value = true;
    console.log("清除按鈕被觸發，輸入框已清空");
  } else {
    console.log("輸入框值變更為:", playerName.value);
  }
};
onBeforeRouteLeave((to, from, next) => {
  if (!userStore.state.isLogin) {
    next(); // 放行
    return;
  }
  if (playerName.value || giftAmount.value) {
    const pendingNext = next;

    dialogStore.show({
      title: "提醒",
      message: ["是否取消本次贈禮？"],
      cancelText: "取消贈禮",
      confirmText: "繼續贈禮",
      cancelAction: () => pendingNext(),
      btnAction: () => pendingNext(false)
    });
  } else {
    next();
  }
});
onMounted(() => {
  // 註冊事件觸發，其他地方可以觸發這邊的函式進行輸入欄位清空
  eventBus.register("clear-give", clearInput);
  fetchGiftQuota();
  fetchFavoriteList();
});

onUnmounted(() => {
  eventBus.remove("clear-give");
});
</script>

<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-member.png"
      imgMobile="title-member-m.png"
    />
    <MemberNav />
    <div class="container-frame frame-style">
      <div class="container-bg no-bg">
        <div class="give-wrap">
          <div class="give-group">
            <div class="give-title">贈禮對象</div>
            <div class="give-content">
              <div class="give-search input-style">
                <div class="input">
                  <input
                    type="search"
                    id="userName"
                    maxlength="10"
                    placeholder="請輸入完整暱稱"
                    v-max-length="'niceName'"
                    v-model="playerName"
                    @input="onInputChange"
                  />
                  <button
                    v-if="fetchPlayerInfoBtn"
                    class="btn-base btn-base-sm btn-search js-search"
                    @click="fetchPlayerInfo"
                  >
                    <span>搜尋</span><b></b>
                  </button>
                  <div
                    class="suggest-list"
                    id="suggestions"
                    v-if="showSuggestion"
                    @click="selectSuggestion()"
                  >
                    <!-- 有結果 -->
                    <div v-if="playerInfo" class="suggestion-item">
                      <img :src="getImageUrl('user-img.png')" />
                      <h2>{{ playerInfo.playerName }}</h2>
                      <span>VIP{{ playerInfo.vipLevel }}</span>
                    </div>

                    <!-- 沒結果 -->
                    <div
                      v-else
                      class="no-results"
                      v-click-outside="() => (showSuggestion = false)"
                    >
                      查無符合暱稱
                    </div>
                  </div>
                </div>
                <button
                  @click="modalStore.openModal('user/TrackModal')"
                  class="btn-base btn-base-sm btn-list js-list"
                >
                  <span>常用名單</span><b></b>
                </button>
              </div>
              <!-- 常用名單未滿 -->
              <div v-if="favoriteList.length < 11" class="give-check">
                <input type="checkbox" id="add" v-model="isAddToFavorite" />
                <label for="add">贈禮後，將玩家加入常用名單</label>
              </div>
              <!-- 常用名單已滿 -->
              <div v-else class="give-check">
                <input type="checkbox" name="" disabled />
                <label
                  >贈禮後，將玩家加入常用名單<span class="red"
                    >( 常用名單已滿 )</span
                  ></label
                >
              </div>
            </div>
          </div>
          <div class="give-group">
            <div class="give-title">贈送項目</div>
            <div class="give-content">
              <div class="give-input input-style">
                <label for="coins">
                  <span>可贈禮金額</span>
                  <button
                    @click="modalStore.openModal('user/QuotaModal', giftQuota)"
                    class="icon-info js-quota"
                  ></button>
                </label>
                <p>
                  <span id="userAmount" class="formatNum">{{
                    thousandSeparator(giftQuota?.playerSendSafeGameCoin) ?? 0
                  }}</span>
                </p>
              </div>
              <div class="hr-solid"></div>
              <div class="give-input input-style">
                <label for="coins">
                  <span>贈禮金額</span>
                </label>
                <div class="input">
                  <input
                    ref="coinsInput"
                    v-model="giftAmount"
                    type="number"
                    inputmode="numeric"
                    pattern="[0-9]*"
                    id="coins"
                    class="js-coins"
                    v-max-length="'giftAmount'"
                    placeholder="請輸入金額數量"
                  />
                </div>
              </div>
              <div class="give-handling">
                <div class="give-fee">
                  <span>手續費1%</span>
                  <div
                    class="icon-info"
                    @click="
                      dialogStore.show({
                        title: '提示',
                        message: [
                          '每筆贈禮收取手續費，手續費依 VIP 不同而異，當手續費不滿 1 金幣以 1 金幣計'
                        ]
                      })
                    "
                  >
                    <button class="js-infopop"></button>
                    <div class="login-tips">
                      <p>每筆贈禮收取手續費，</p>
                      <p>手續費依VIP不同而異，</p>
                      <p>當手續費不滿1金幣以1金幣計。</p>
                    </div>
                  </div>
                </div>
                <span class="formatNum">{{
                  thousandSeparator(feeAmount)
                }}</span>
              </div>
              <div class="hr-solid"></div>
              <div class="give-total">
                <h2>總金額</h2>
                <h2>
                  <span class="formatNum">{{
                    thousandSeparator(totalAmount)
                  }}</span>
                </h2>
              </div>
            </div>
          </div>
          <div class="give-bottom">
            <button
              id="submitBtn"
              class="btn-base btn-blue-lg btn-submit js-submit"
              @click="onSendGift"
            >
              <span>下一步</span><b></b>
            </button>
          </div>
        </div>
      </div>
      <!-- 等級鎖定 -->
      <div v-if="userData.level < OPEN_GIVE_LEVEL" class="lock-wrap">
        <div class="lock-center">
          <div class="lock-text">
            <p>{等級{{ OPEN_GIVE_LEVEL }}}</p>
            <p>解鎖贈禮功能</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
