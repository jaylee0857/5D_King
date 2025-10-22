<script setup lang="ts">
import { useUserStore } from "@/store/user.store";
import { useRouter } from "vue-router";
import { getImageUrl } from "@/utils/getImageUrl";
import { useModalStore } from "@/store/modal.store"; // 🧠 Modal 管理 Store

const router = useRouter();
const modalStore = useModalStore();
const userStore = useUserStore();
const onLogout = () => {
  userStore.onLogout();
  router.replace("/home");
  modalStore.closeModal();
};
</script>

<template>
  <div id="userPop" class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button
          class="popup-close js-close"
          @click.prevent="modalStore.closeModal()"
        ></button>
        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>會員資料</h2>
          </div>
          <div class="popup-content no-padding">
            <div class="side-user">
              <img :src="getImageUrl('user-img.png')" />
              <span>
                <img :src="getImageUrl('vip-0.png')" />
              </span>
            </div>
            <div class="side-info">
              <h2 id="userID">
                <span>{{ userStore.state.userData.playerName }}</span>
              </h2>
              <ul>
                <li class="lv">
                  <p>LV{{ userStore.state.userData.vipLevel }}</p>
                </li>
                <li class="amount">
                  <p id="userAmount">{{ userStore.state.userData.gameCoin }}</p>
                </li>
              </ul>
            </div>
            <div class="side-btns">
              <router-link
                to="/_member/personal"
                @click="modalStore.closeModal()"
                class="btn-base btn-blue-sm"
                ><span>設定</span><b></b
              ></router-link>
              <button class="btn-base btn-blue-sm" @click.prevent="onLogout">
                <span>登出</span><b></b>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="popup-bg"><b></b></div>
    </div>
    <div class="popup-mask" data-close="false"></div>
    <button class="popup-close for-mobile js-close"></button>
  </div>
</template>

<style scoped lang="scss"></style>
