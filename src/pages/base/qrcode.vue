<script setup lang="ts">
// 跳轉頁面，掃描qrcode後會跳轉到此頁面判斷裝置後，跳轉至對應的下載頁面
import { detectDevice } from "@/utils/device";
import { useSystemStore } from "@/store/system.store";
const systemStore = useSystemStore();

const forward = () => {
  const device = detectDevice();
  switch (device) {
    case "android":
      console.log("android");
      window.location.href = systemStore.links.android;
      break;
    case "ios":
      console.log("ios");
      window.location.href = systemStore.links.ios;
      break;
    default:
      console.log("default");
      window.location.href = systemStore.links.ios;
  }
};

const init = async () => {
  await systemStore.getLinks();
  forward();
};

init();
</script>
