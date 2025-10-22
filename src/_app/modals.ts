// 📄 _app/modals.ts
import { defineAsyncComponent } from "vue";

const modalFiles = import.meta.glob("@/components/modal/**/*.vue");

const modalMap: Record<string, ReturnType<typeof defineAsyncComponent>> = {};
const logMap: Record<string, string> = {};

for (const path in modalFiles) {
  const matched = path.match(/components\/modal\/(.+)\.vue$/);
  if (matched && matched[1]) {
    const key = matched[1]; // 取得像是 "auth/LoginModal" 或 "AdultCertificationModal"
    modalMap[key] = defineAsyncComponent(modalFiles[path] as any);
    logMap[key] = path; // 僅用於開發 log 顯示
  }
}

// ✅ 僅在開發階段顯示所有 modal 對應表
if (import.meta.env.DEV) {
  // console.log("✅ Modal 註冊對照表如下：");
  // console.table(logMap);
}

export default modalMap;
