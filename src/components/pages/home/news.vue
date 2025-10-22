<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl"; // 載入取得圖片 URL 的工具函式
import { getNewsList } from "@/apis/notice.api"; // 載入 API 取得新聞列表的方法
import { NewsModel } from "@/models/notice.model";
import { useDialogStore } from "@/store/dialog.store";
import { NewsAdapterService } from "@/adapters/notice.adapter";
import { isTimeInPast } from "@/utils/date"; // 載入新聞資料轉換服務

const router = useRouter();
const dialogStore = useDialogStore(); // 使用 Dialog Store 來顯示提示訊息

/**
 * 前往公告詳情頁面
 * @param newsId - 公告的 id
 * @param endTime - 公告的結束時間
 */
const goNewsDetail = (newsId: number, endTime: string) => {
  const isExpired = isTimeInPast(endTime);
  if (isExpired) {
    // 如果新聞已過期，則不進行跳轉
    dialogStore.show({
      title: "提示", // 顯示的標題文字
      message: ["公告已下架"] // 支援單行或多行訊息（陣列）
      // 沒有 confirmText、btnAction、link 時 → 純提示用途
    });
    return;
  }
  // 例如使用 router 導向新聞詳情頁
  router.push({
    path: "/_news/news_view",
    query: {
      id: newsId
    }
  });
};

// 使用 Map 儲存 tag 與對應顏色的映射關係
const tagColorMap = new Map<string, string>([
  ["系統", "#1CDADC"], // 當 tag 為 "系統" 時，使用白色
  ["促銷", "#FF02BB80"], // 當 tag 為 "系統" 時，使用白色
  ["其他", "#f9cc44"], // 當 tag 為 "其他" 時，使用 #f9cc44
  ["活動", "#DCBF1C80"], // 當 tag 為 "其他" 時，使用 #f9cc44
  ["遊戲", "#f76965"] // 當 tag 為 "遊戲" 時，使用 #f76965
]);
const tabs = ref(["全部", "遊戲", "其他", "系統"]);
const activeTabs = ref("全部");
let timeoutId: NodeJS.Timeout | null = null; // 用於儲存 setTimeout 的 ID
const handelTabs = (tab: string) => {
  activeTabs.value = tab;
};
/**
 * 根據 tag 取得對應的顏色
 * @param tag - 新聞的 tag 值
 * @returns 返回對應的顏色，若無對應則預設返回白色
 */
const getTagColor = (tag: string): string => {
  return tagColorMap.get(tag) || "#fff";
};

/**
 * 格式化日期字串
 * @param dateString - API 回傳的日期字串，例如 "2025-01-01T08:00:00+08:00"
 * @returns 格式化後的日期字串，例如 "2025/01/01"
 */
const formatDate = (dateString: string): string => {
  // 取出前10個字元 (YYYY-MM-DD格式)
  const datePart = dateString.substring(0, 10);

  // 使用 split('-') 把年月日分開成陣列 [YYYY, MM, DD]
  const parts = datePart.split("-");

  // 取出月份和日期 (parts[1] 是月, parts[2] 是日)，並組成 MM/DD 格式
  return `${parts[1]}/${parts[2]}`;
};

// 定義一個響應式變數存放新聞列表
const newsList = ref<NewsModel[]>([]); // 初始值為空陣列

/**
 * 取得新聞資料並轉換格式
 */
const fetchNews = async () => {
  const response = await getNewsList({ page: 1, pageLimit: 6 });

  // ✅ 若 API 回傳成功
  if (response.errorCode === 0) {
    // ✅ 使用轉換器將原始資料轉換成前端格式
    const adaptedList = NewsAdapterService.adaptMany(response.data);
    newsList.value = adaptedList.sort(
      (a, b) => new Date(b.endTime).getTime() - new Date(a.endTime).getTime()
    );
    console.log("新聞列表", newsList.value);
  } else {
    console.warn("❌ 取得新聞列表失敗", response.errorMessage);
  }
};
const filteredNewsList = computed(() => {
  if (activeTabs.value === "全部") {
    return newsList.value;
  }
  return newsList.value.filter((item) => item.tag === activeTabs.value);
});
// 元件掛載完成後，呼叫 fetchNews 取得新聞資料
onMounted(() => {
  fetchNews();
  timeoutId = setInterval(() => {
    fetchNews();
  }, 15000); // 每分鐘更新一次新聞列表
});

onUnmounted(() => {
  if (timeoutId) {
    clearInterval(timeoutId); // 清除定時器
  }
});
</script>

<template>
  <div class="news-wrap">
    <!-- 新聞標題區塊 -->
    <!-- <div class="news-title">
      <img :src="getImageUrl('title-news.png')" alt="新聞標題圖片" />
      <img :src="getImageUrl('title-news-m.png')" alt="手機新聞標題圖片" />
    </div> -->
    <!-- 新聞內容區塊 -->
    <div class="news-bg newFrame-style">
      <div class="news-list">
        <div class="titleBox">
          <img :src="getImageUrl('news_icon.png')" alt="" />
          <h2>最新公告</h2>
          <h3>NEWS</h3>
        </div>
        <div class="news-list-tab">
          <li
            v-for="(item, index) in tabs"
            :key="index"
            :class="{ 'news-list-tab--active': activeTabs === item }"
            @click="handelTabs(item)"
          >
            【{{ item }}】
          </li>
        </div>
        <ul>
          <!-- 遍歷 newsList，依據每筆資料產生列表項 -->
          <li
            v-for="item in filteredNewsList"
            :key="item.noticeID"
            @click="goNewsDetail(item.noticeID, item.endTime)"
          >
            <a @click.prevent>
              <p>
                <!-- 根據 item.tag 設定對應顏色 -->
                <span :style="{ color: getTagColor(item.tag) }">
                  【{{ item.tag }}】
                </span>
              </p>
              <!-- 新聞標題 -->
              <p>{{ item.title }}</p>
              <!-- 格式化後的日期 -->
              <p>{{ formatDate(item.endTime) }}</p>
            </a>
          </li>
        </ul>
      </div>
      <!-- 新聞底部連結 -->
      <div class="news-bottom">
        <router-link to="/_news/news">MORE</router-link>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
