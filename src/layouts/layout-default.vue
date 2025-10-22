<script setup lang="ts">
import MobileHeader from "@/components/layout/MobileHeader.vue";
import Header from "@/components/common/Header.vue";
import MobileTitle from "@/components/layout/MobileTitle.vue";
import Title from "@/components/layout/Title.vue";
import Footer from "@/components/layout/Footer.vue";
import MobileFooter from "@/components/layout/MobileFooter.vue";
import MobileDownloadFooter from "@/components/layout/MobileDownloadFooter.vue";
import LeftSidebar from "@/components/layout/LeftSidebar.vue";
import RightSidebar from "@/components/layout/RightSidebar.vue";
import MobileMenu from "@/components/layout/MobileMenu.vue";
import { useRoute } from "vue-router";

const route = useRoute();
// 根據路由來判斷是否顯示 Logo（只在 /home 顯示）
const atHome = computed(() => route.path === "/home");

// 綁定 Layout 主體
const layoutCenter = ref<HTMLElement | null>(null);

// 🔹 **存取 `MobileHeader.vue`、`Footer.vue` 和 `MobileFooter.vue`**
const mobileHeader = ref<InstanceType<typeof MobileHeader> | null>(null);
const footer = ref<InstanceType<typeof Footer> | null>(null);
const mobileFooter = ref<InstanceType<typeof MobileFooter> | null>(null);
const layoutClassName = computed(() => `layout-${route.name.toString()}`);

// 🔥 **計算 Layout 高度**
const updateLayoutHeight = () => {
  if (
    !layoutCenter.value ||
    !footer.value?.footer ||
    !mobileFooter.value?.mobileFooter ||
    !mobileHeader.value?.mobileHeader
  )
    return;

  const allHeight =
    footer.value.footer.offsetHeight +
    mobileFooter.value.mobileFooter.offsetHeight +
    mobileHeader.value.mobileHeader.offsetHeight;

  layoutCenter.value.style.minHeight = `calc(100vh - ${allHeight}px)`;
};

// 監聽視窗變化
const onResize = () => {
  nextTick(updateLayoutHeight);
};
// 監聽組件卸載，移除監聽器
onUnmounted(() => {
  window.removeEventListener("resize", onResize);
});

// 控制 menu 是否開啟
const isMenuActive = ref(false);

// 切換 menu 狀態
const toggleMenu = () => {
  isMenuActive.value = !isMenuActive.value;
};

const goToTop = () => {
  const mainWrap = document.querySelector(".layout-wrap") as HTMLElement;

  if (!mainWrap) return;

  const start = mainWrap.scrollTop; // 初始滾動位置
  const distance = 0 - start; // 滾動距離
  const duration = 500; // 滾動持續時間
  const startTime = performance.now();

  const smoothScroll = (currentTime: number) => {
    const elapsed = currentTime - startTime; // 已經過去的時間
    const progress = Math.min(elapsed / duration, 1); // 進度 (0~1)
    const easing = easeInOutQuad(progress); // 平滑函數
    mainWrap.scrollTop = start + distance * easing; // 設定滾動》位置

    if (progress < 1) {
      requestAnimationFrame(smoothScroll); // 繼續下一幀
    }
  };

  const easeInOutQuad = (t: number) =>
    t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

  requestAnimationFrame(smoothScroll); // 開始動畫
};
// ✅ 控制 header 是否因滾動而加上特效
const isScrolled = ref(false);
// 監聽 layout-wrap 滾動事件，設定 isScrolled 狀態
const layoutWrapRef = ref<HTMLElement | null>(null); // 綁定 layout-wrap
const handleScroll = () => {
  // console.log("handleScroll");
  const scrollTop = layoutWrapRef.value?.scrollTop ?? 0;
  isScrolled.value = scrollTop > 0;
};
// 卸載時移除滾動事件監聽
onUnmounted(() => {
  if (layoutWrapRef.value) {
    layoutWrapRef.value.removeEventListener("scroll", handleScroll);
  }
});

//  用來監聽首頁 logo 區塊是否還在可視範圍內（IntersectionObserver）
const logoRef = ref<HTMLElement | null>(null);
const showFooter = ref(false);
let observer: IntersectionObserver;

onMounted(() => {
  if (layoutWrapRef.value) {
    layoutWrapRef.value.addEventListener("scroll", handleScroll);
  }
  observer = new IntersectionObserver(
    ([entry]) => {
      showFooter.value = !entry.isIntersecting;
    },
    {
      root: null,
      threshold: 0.1 // 建議不要用 0，可能過敏感
    }
  );

  nextTick(() => {
    if (logoRef.value instanceof Element) {
      observer.observe(logoRef.value);
    }
  });

  updateLayoutHeight();
  window.addEventListener("resize", onResize);
});

// 卸載時關閉 IntersectionObserver
onBeforeUnmount(() => {
  observer.disconnect();
});
// 當路由為首頁時，重新判斷 logo 是否還在畫面中，並更新 showFooter 狀態

watchEffect(() => {
  if (route.path === "/home" && logoRef.value) {
    nextTick(() => {
      const rect = logoRef.value!.getBoundingClientRect();
      const isIntersecting = rect.top < window.innerHeight && rect.bottom > 0;
      showFooter.value = !isIntersecting;

      // ⚠️ 重新觀察一次 logo
      observer?.disconnect?.();
      observer.observe(logoRef.value!);
    });
  }
});
</script>

<template>
  <!-- mobile header -->
  <MobileHeader @toggleMenu="toggleMenu" :isScrolled="isScrolled" />
  <!-- Mobile Menu -->
  <MobileMenu :isActive="isMenuActive" @toggleMenu="toggleMenu" />
  <!-- main -->
  <main class="layout-wrap" ref="layoutWrapRef" :class="layoutClassName">
    <div ref="layoutCenter" class="layout-center">
      <!-- header -->
      <Header></Header>
      <div class="container-wrap">
        <!-- 左側 -->
        <LeftSidebar />
        <!-- 中 -->
        <div class="container-center">
          <!-- mobile title首頁下載顯示 -->
          <div v-if="atHome" ref="logoRef" class="container-logoRef">
            <MobileTitle />
          </div>
          <Title v-if="atHome" />

          <slot />
          <!-- mobile footer -->
          <MobileFooter ref="mobileFooter" />
        </div>
        <!-- 右側 -->
        <RightSidebar />
        <!-- mobile footer -->
      </div>
    </div>

    <!-- MobileDownloadFooter -->
    <MobileDownloadFooter v-if="showFooter && atHome" />

    <Footer ref="footer" />
  </main>

  <!-- mobile go top -->
  <button class="mobile-top" @click="goToTop"></button>
</template>
