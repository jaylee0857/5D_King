import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import { useUserStore } from "@/store/user.store";
import { useModalStore } from "@/store/modal.store";
import createRoutes from "@/_app/routes";

/* ✅ 預設導入頁面設定 */
const options = {
  defaultPath: "/home"
};

/* ✅ 建立 scroll 記憶 Map（手機版使用） */
const scrollMap = new Map<string, number>();

/* ✅ 建立 Router 實例 */
const router = createRouter({
  // 使用 history 模式
  history: createWebHistory(),

  // 掛載處理好的 routes
  routes: createRoutes(options) as Array<RouteRecordRaw>,

  // ✅ 設定捲動行為（含手機版還原 scrollTop、電腦版 smooth scroll）
  scrollBehavior(to, from, savedPosition) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isMobile =
          typeof window !== "undefined" && window.innerWidth <= 768;
        const layoutWrap = document.querySelector(
          ".layout-wrap"
        ) as HTMLElement;

        if (isMobile && layoutWrap) {
          // ✅ 取出上一次 from.fullPath 對應的 scrollTop
          const restoredScrollTop = scrollMap.get(to.fullPath) ?? 0;

          layoutWrap.scrollTo({
            top: restoredScrollTop,
            behavior: "smooth"
          });

          return resolve(false); // 手機版由我們自己處理 scroll
        } else {
          // ✅ 電腦版 scroll 處理
          if (savedPosition) {
            window.scrollTo({
              top: savedPosition.top,
              left: savedPosition.left ?? 0,
              behavior: "smooth"
            });
          } else {
            window.scrollTo({
              top: 0,
              behavior: "smooth"
            });
          }

          resolve(false); // 電腦版我們也自己處理 scroll
        }
      }, 300); // 等待畫面渲染完成
    });
  }
});

/* ✅ 登入保護頁面清單（支援前綴） */
const protectedPaths = ["/_member", "/_deposit"];

/* ✅ 路由守衛：記錄手機版 layout 的 scrollTop */
router.beforeEach((to, from, next) => {
  const isMobile = window.innerWidth <= 768;
  const layoutWrap = document.querySelector(".layout-wrap") as HTMLElement;

  if (isMobile && layoutWrap) {
    const scrollTop = layoutWrap.scrollTop;

    // ✅ 將目前頁面的 scrollTop 存到 scrollMap
    scrollMap.set(from.fullPath, scrollTop);
  }

  next();
});

/* ✅ 路由守衛：驗證登入權限 */
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore();
  const modalStore = useModalStore();

  // ✅ 確保用戶資料已經加載並更新狀態
  const isUserValid = await userStore.refreshUserState();

  // ✅ 檢查是否為需要登入的路由
  const needsAuth = protectedPaths.some((prefix) => to.path.startsWith(prefix));

  if (needsAuth && !isUserValid) {
    // ✅ 未登入，顯示登入彈窗並導回首頁
    modalStore.openModal("auth/LoginModal");
    await router.replace({ path: "/" });
    return next(false); // ✅ 阻止路由跳轉
  }

  next(); // ✅ 通過驗證，繼續跳轉
});

export default router;
