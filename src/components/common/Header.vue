<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { useRoute } from "vue-router";
import { useModalStore } from "@/store/modal.store";
import { useUserStore } from "@/store/user.store";
import { thousandSeparator } from "@/utils/ThousandSeparator";

const modalStore = useModalStore();
const route = useRoute();
const userStore = useUserStore();
const isLoggedIn = computed(() => userStore.state.isLogin);

// 取得當前路由的 "大分類" (第一個路由層級)
const currentCategory = computed(() => {
  const segments = route.path.split("/").filter(Boolean); // 移除空值
  return segments.length > 0 ? segments[0] : "home"; // 如果沒有大分類，預設為 "home"
});

const openLogin = () => {
  modalStore.openModal("auth/LoginModal");
};
const userInfo = ref({
  id: computed(() => userStore.state.userData.playerName),
  level: computed(() => userStore.state.userData.level),
  amount: computed(() => userStore.state.userData.gameCoin),
  vipImage: getImageUrl("vip-0.png"),
  profileImage: getImageUrl("auth-img.png")
});
// 登出方法
const logout = () => {
  // isLoggedIn.value = false;
  userStore.onLogout();
};
const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 0;
};

const mainCenterDomWidth = ref<number>(0);

const monitorMainCenterSize = () => {
  const monitorDom = document.querySelector(
    ".container-center"
  ) as HTMLDivElement;
  const minSize = 600;
  mainCenterDomWidth.value = Math.max(monitorDom.offsetWidth, minSize);
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
  window.addEventListener("resize", monitorMainCenterSize);
  monitorMainCenterSize();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", monitorMainCenterSize);
});
</script>

<template>
  <!-- 桌面版 header -->
  <header
    class="header-wrap desktop"
    :class="{ 'header-wrap-scroll': isScrolled }"
  >
    <div class="header-nav">
      <ul :style="{ maxWidth: mainCenterDomWidth + 'px' }">
        <li>
          <router-link to="/">
            <img :src="getImageUrl('logo-icon.png')" />
          </router-link>
        </li>
        <li :class="{ 'is-active': currentCategory === '_deposit' }">
          <a @click.prevent>儲值專區</a>
          <div class="header-sub">
            <router-link to="/_deposit/deposit">超值禮包</router-link>
            <router-link to="/_deposit/deposit">贈禮</router-link>
            <router-link to="/_deposit/serialNumber">交易紀錄</router-link>
            <router-link to="/_deposit/introduction">禮包介紹</router-link>
          </div>
        </li>
        <li :class="{ 'is-active': currentCategory === '_news' }">
          <a @click.prevent>最新公告</a>
          <div class="header-sub">
            <router-link to="/_news/news">全部公告</router-link>
            <router-link to="/_news/activity">活動公告</router-link>
            <router-link to="/_news/promotional">促銷公告</router-link>
            <router-link to="/_news/system">系統公告</router-link>
          </div>
        </li>
        <li :class="{ 'is-active': currentCategory === '_member' }">
          <a @click.prevent>會員專區</a>
          <div class="header-sub">
            <router-link to="/_member/personal">個人資訊</router-link>
            <router-link to="/_member/give">贈禮</router-link>
            <router-link to="/_member/transaction">交易記錄</router-link>
            <router-link to="/_member/bigPrize">大獎時刻</router-link>
          </div>
        </li>
        <li :class="{ 'is-active': currentCategory === '_tutorial' }">
          <a @click.prevent>新手教學</a>
          <div class="header-sub">
            <router-link to="/_tutorial/intro">遊戲說明</router-link>
            <router-link to="/_tutorial/interface">介面操作</router-link>
            <router-link to="/_tutorial/vip">VIP介紹</router-link>
            <router-link to="/_tutorial/level">等級介紹</router-link>
          </div>
        </li>
        <li :class="{ 'is-active': currentCategory === '_ranking' }">
          <a @click.prevent>排行榜</a>
          <div class="header-sub">
            <router-link to="/_ranking/richList">富豪榜</router-link>
            <router-link to="/_ranking/singleGame">單局倍率榜</router-link>
            <router-link to="/_ranking/lottery">彩金榜</router-link>
          </div>
        </li>
        <li :class="{ 'is-active': currentCategory === '_support' }">
          <a @click.prevent>客服中心</a>
          <div class="header-sub">
            <router-link to="/_support/contact">意見回饋</router-link>
            <router-link to="/_support/faq">常見問題</router-link>
            <router-link to="/_support/rules">相關規範</router-link>
            <router-link to="/_support/suspensionList">停權名單</router-link>
          </div>
        </li>
        <li v-if="!isLoggedIn">
          <router-link to="/">
            <div
              :src="getImageUrl('login-btn.png')"
              class="header-nav-login"
              @click="openLogin"
            >
              <p>會員登入</p>
            </div>
          </router-link>
        </li>
        <li v-else>
          <div>
            <div
              :src="getImageUrl('login-btn.png')"
              class="header-nav-alreadyLogged"
            >
              <img
                :src="userInfo.profileImage"
                alt="使用者頭像"
                class="header-nav-alreadyLogged--img"
              />
              <div>
                <p>{{ userInfo.id }}</p>
                <div class="header-nav-alreadyLogged--box">
                  <img
                    class="header-nav-alreadyLogged--gold"
                    :src="getImageUrl('icon-amount.png')"
                    alt=""
                  />
                  <p>{{ thousandSeparator(userInfo.amount) }}</p>
                </div>
              </div>
              <span class="header-nav-alreadyLogged--icon"></span>
            </div>
          </div>
          <div class="header-sub header-sub-box">
            <div class="header-sub-member">
              <div class="header-sub-member--box">
                <img
                  :src="userInfo.profileImage"
                  alt="使用者頭像"
                  class="header-sub-member--img"
                />
                <img
                  :src="userInfo.vipImage"
                  alt="VIP 等級"
                  class="header-sub-member--grade"
                />
              </div>

              <h2>{{ userInfo.id }}</h2>
            </div>
            <div class="header-sub-member">
              <div class="header-sub-member--block">
                <div class="header-sub-member--title">
                  <img :src="getImageUrl('star-icon.png')" alt="" />
                  <p>等級</p>
                </div>
                <p>LV{{ userInfo.level }}</p>
              </div>
              <div class="header-sub-member--block">
                <div class="header-sub-member--title">
                  <img :src="getImageUrl('money-icon.png')" alt="" />
                  <p>金幣</p>
                </div>
                <p>{{ thousandSeparator(userInfo.amount) }}</p>
              </div>
            </div>
            <div class="header-sub-member2">
              <router-link to="/_member/personal">
                <div class="header-sub-member--block">
                  <div class="header-sub-member--title">
                    <img :src="getImageUrl('tool-icon.png')" alt="" />
                    <p>設定</p>
                  </div>
                </div></router-link
              >
              <div class="header-sub-member--block" @click="logout">
                <div class="header-sub-member--title">
                  <img
                    class="header-sub-member--user-icon"
                    :src="getImageUrl('signOut-icon.png')"
                    alt=""
                  />
                  <p>登出</p>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </header>
</template>
