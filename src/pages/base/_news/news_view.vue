<script setup lang="ts">
// 取得當前路由資訊
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import NewsNav from "@/components/pages/_news/NewsNav.vue"; // 導覽列元件

import { getNewsDetail } from "@/apis/notice.api"; // 載入 API 取得新聞列表的方法
import { NewsDetailAdapterService } from "@/adapters/notice.adapter"; // 載入新聞資料轉換服務
import { NewsDetailModel } from "@/models/notice.model";
const router = useRouter();

const route = useRoute();
const gameId = ref(Number(route.query.id));
// 從 URL 上取出 ?id=xxx
const tagColor = ref("");
const tagColorMap = new Map<string, string>([
  ["系統", "#fff"], // 當 tag 為 "系統" 時，使用白色
  ["其他", "#f9cc44"], // 當 tag 為 "其他" 時，使用 #f9cc44
  ["遊戲", "#f76965"] // 當 tag 為 "遊戲" 時，使用 #f76965
]);
// 標籤對應顏色取得函式（放外面）
const getTagColor = (tag: string): string => {
  return tagColorMap.get(tag) || "#fff";
};

const newsDetail = ref<NewsDetailModel>({
  noticeID: 0,
  tag: "",
  title: "",
  content: "",
  startTime: "",
  endTime: "",
  createdAt: "",
  prevID: null,
  nextID: null
}); // 用 toLocaleDateString 搭配格式化選項

const fetchNews = async () => {
  const response = await getNewsDetail({ noticeID: Number(gameId.value) });
  if (response.errorCode === 0) {
    console.log(response, "response");
    newsDetail.value = NewsDetailAdapterService.adapt(response.data);
    // 抓完資料後再格式化
    const formatted = new Date(newsDetail.value.createdAt).toLocaleDateString(
      "zh-TW",
      {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }
    );
    newsDetail.value.createdAt = formatted;
    // 設定對應顏色
    tagColor.value = getTagColor(newsDetail.value.tag);
    console.log(" createdAt", newsDetail.value.createdAt);
    console.log(" nextID", newsDetail.value.nextID);
  }
};
const goNewsDetail = (newsId: number | null) => {
  if (newsId === null) return; // 避免傳進 null 導致 router.push 出錯
  router.push(`/news/news_view?id=${newsId}`);
};

// 監聽 URL 的 id 有變動就自動重新抓資料
watch(
  () => route.query.id,
  (newId) => {
    if (newId) {
      gameId.value = Number(newId);
      fetchNews();
    }
  }
);

const init = () => {
  fetchNews();
};
init();
// 取得 `id` 參數
console.log("gameId", gameId.value);
</script>

<template>
  <div class="container-content">
    <ContainerTitle imgDesktop="title-news.png" imgMobile="title-news-m.png" />
    <NewsNav />
    <div class="container-frame frame-style">
      <div class="news-view-title">
        <p>
          <span :style="{ color: tagColor }">{{ newsDetail.tag }}</span>
        </p>
        <p>{{ newsDetail.title }}</p>
        <p>{{ newsDetail.createdAt }}</p>
      </div>
      <div class="container-bg no-full">
        <!-- 此處將由 JavaScript 插入內容 -->
        <div
          class="container-article"
          v-if="newsDetail.content !== ''"
          v-html="newsDetail.content"
        ></div>
        <div class="container-article" v-else>
          <p>詳細資訊暫無內容</p>
        </div>
      </div>
      <div class="container-bottom">
        <div class="pagination">
          <button
            class="prev-page"
            :disabled="newsDetail.prevID === null"
            @click="goNewsDetail(newsDetail.prevID)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 12 12"
              enable-background="new 0 0 12 12"
              xml:space="preserve"
            >
              <path
                d="M7.7,1.7l-3.9,4C3.7,5.8,3.7,5.9,3.7,6c0,0.1,0,0.2,0.1,0.3l3.9,4c0.1,0.1,0.2,0.1,0.2,0.1c0.1,0,0.2,0,0.2-0.1
                                                c0.1-0.1,0.1-0.2,0.1-0.2c0-0.1,0-0.2-0.1-0.2L4.5,6l3.7-3.8C8.3,2.2,8.3,2.1,8.3,2s0-0.2-0.1-0.2C8.1,1.7,8,1.7,7.9,1.7
                                                C7.8,1.7,7.8,1.7,7.7,1.7L7.7,1.7z"
              />
            </svg>
          </button>
          <router-link to="/_news/news">回列表</router-link>
          <button
            class="next-page"
            :disabled="newsDetail.nextID === null"
            @click="goNewsDetail(newsDetail.nextID)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 12 12"
              enable-background="new 0 0 12 12"
              xml:space="preserve"
            >
              <path
                d="M4.3,10.3l3.9-4C8.3,6.2,8.3,6.1,8.3,6c0-0.1,0-0.2-0.1-0.3l-3.9-4C4.2,1.7,4.2,1.7,4.1,1.7c-0.1,0-0.2,0-0.2,0.1
                                                C3.7,1.8,3.7,1.9,3.7,2c0,0.1,0,0.2,0.1,0.2L7.5,6L3.8,9.7C3.7,9.8,3.7,9.9,3.7,10s0,0.2,0.1,0.2s0.2,0.1,0.2,0.1
                                                C4.2,10.3,4.2,10.3,4.3,10.3L4.3,10.3z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
