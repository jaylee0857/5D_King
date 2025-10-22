<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { useUserStore } from "@/store/user.store";
import { useModalStore } from "@/store/modal.store";

const userStore = useUserStore();
const modalStore = useModalStore();

const mobileHeader = ref<HTMLElement | null>(null);
defineExpose({ mobileHeader });
const emit = defineEmits(["toggleMenu"]);

defineProps<{
  isScrolled: boolean;
}>();
</script>
<template>
  <header
    ref="mobileHeader"
    class="mobile-header"
    :class="{ 'mobile-header-scroll': isScrolled }"
  >
    <button class="header-btn" @click="emit('toggleMenu')"></button>
    <router-link to="/">
      <img class="mb-login-icon" :src="getImageUrl('logo-icon.png')" />
    </router-link>
    <div class="side-links">
      <ul>
        <li v-if="!userStore.state.isLogin">
          <button
            class="mb-login-btn"
            @click="modalStore.openModal('auth/LoginModal')"
          ></button>
        </li>
        <figure
          v-else
          class="js-info"
          @click="modalStore.openModal('auth/PlayerDataModal')"
        >
          <img class="mb-login-img" :src="getImageUrl('auth-img.png')" alt="" />
        </figure>
      </ul>
    </div>
  </header>
</template>
