<script setup lang="ts">
// import { getImageUrl } from "@/utils/getImageUrl";
// import { useUserStore } from "@/store/user.store";
// import router from "@/router";
// import { useModalStore } from "@/store/modal.store";
// import { thousandSeparator } from "@/utils/ThousandSeparator";
// const modalStore = useModalStore();
// const userStore = useUserStore();
// const isLoggedIn = computed(() => userStore.state.isLogin);
// const openLogin = () => {
//   modalStore.openModal("auth/LoginModal");
// };
// 是否已登入

// 使用者資訊（假設從 API 取得）
// const userInfo = ref({
//   id: computed(() => userStore.state.userData.playerName),
//   level: computed(() => userStore.state.userData.level),
//   amount: computed(() => userStore.state.userData.gameCoin),
//   vipImage: getImageUrl("vip-0.png"),
//   profileImage: getImageUrl("auth-img.png")
// });
// console.log(userStore.state.userData, "userInfouserInfo");
// // 登出方法
// const logout = () => {
//   // isLoggedIn.value = false;
//   userStore.onLogout();
// };
// const goTopUP = () => {
//   if (isLoggedIn.value) {
//     router.push("/_deposit/deposit");
//   } else {
//     openLogin();
//   }
// };
</script>

<template>
  <div class="container-left">
    <!-- 未登入 -->
    <!-- <div v-if="!isLoggedIn" class="side-wrap left">
      <div class="side-bg frame-style">
        <div class="side-links">
          <ul>
            <li>
              <button @click="openLogin" class="btn-base btn-blue-sm js-login">
                <span>會員登入</span><b></b>
              </button>
            </li>
            <li>
              <div class="btn-base btn-brown-sm" @click="goTopUP">
                <span>立即儲值</span><b></b>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div> -->

    <!-- 已登入 -->
    <!-- <div v-else class="side-wrap left">
      <div class="side-bg frame-style">
        <div class="side-links">
          <ul>
            <li>
              <router-link to="/_deposit/deposit" class="btn-base btn-brown-sm"
                ><span>立即儲值</span><b></b
              ></router-link>
            </li>
          </ul>
        </div>
      </div>

      <div class="side-bg frame-style no-padding">
        <div class="side-user">
          <img :src="userInfo.profileImage" alt="使用者頭像" />
          <span>
            <img :src="userInfo.vipImage" alt="VIP 等級" />
          </span>
        </div>

        <div class="side-info">
          <h2 id="userID">
            <span>{{ userInfo.id }}</span>
          </h2>
          <ul>
            <li class="lv">
              <p>{{ userInfo.level }}</p>
            </li>
            <li class="amount">
              <p id="userAmount">{{ thousandSeparator(userInfo.amount) }}</p>
            </li>
          </ul>
        </div>

        <div class="side-btns">
          <router-link class="btn-base btn-blue-sm" to="/_member/personal">
            <span>設定</span><b></b
          ></router-link>
          <button @click="logout" class="btn-base btn-blue-sm">
            <span>登出</span><b></b>
          </button>
        </div>
      </div>
    </div> -->
  </div>
</template>
