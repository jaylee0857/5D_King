<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { onMounted } from "vue";
import { useDialogStore } from "@/store/dialog.store";

const route = useRoute();
const router = useRouter();
const dialogStore = useDialogStore();

onMounted(() => {
  const status = route.query.status;
  router.replace("/_deposit/deposit");
  if (status === "1") {
    // ✅ 成功提示
    dialogStore.show({
      title: "儲值結果",
      message: ["儲值成功"]
    });
  } else if (status === "0") {
    // ❌ 失敗提示
    dialogStore.show({
      title: "儲值結果",
      message: ["儲值失敗，請重新嘗試"]
    });
  } else {
    // 若無 status，或是 status 為其他值，直接導回
  }
});
</script>
