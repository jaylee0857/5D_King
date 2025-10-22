// downloadUrl.ts
import { useSystemStore } from "@/store/system.store";
import { detectDevice } from "@/utils/device";

export function getDownloadUrl() {
  const systemStore = useSystemStore(); // ✅ 僅在 function 執行時才使用
  const device = detectDevice();

  switch (device) {
    case "android":
      return systemStore.links.android;
    case "ios":
      return systemStore.links.ios;
    default:
      return systemStore.links.ios;
  }
}
