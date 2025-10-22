<script setup lang="ts">
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import NewsNav from "@/components/pages/_news/NewsNav.vue"; // 導覽列元件

// import { getImageUrl } from "@/utils/getImageUrl"; // 載入取得圖片 URL 的工具函式
import { getNewsList } from "@/apis/notice.api"; // 載入 API 取得新聞列表的方法
import { NewsModel } from "@/models/notice.model";
import { PaginationModel } from "@/models/common.modal";

import { NewsAdapterService } from "@/adapters/notice.adapter"; // 載入新聞資料轉換服務
import Pagination from "@/components/common/Pagination.vue";
const router = useRouter();
// 分頁資訊
const paginate = ref<PaginationModel>({
  page: 1,
  pageLimit: 18,
  totalPages: 1,
  totalCount: 0
});

// 換頁事件處理
const onPageChange = (newPage: number) => {
  if (newPage !== paginate.value.page) {
    paginate.value.page = newPage;
    fetchNews(newPage); // ✅ 重新抓取該頁數的新聞
  }
};
/**
 * 前往新聞詳情頁面
 * @param newsId - 新聞的 id
 */
const goNewsDetail = (newsId: number) => {
  // 例如使用 router 導向新聞詳情頁
  console.log(newsId);
  router.push(`/news/news_view?id=${newsId}`);
};

// 使用 Map 儲存 tag 與對應顏色的映射關係
const tagColorMap = new Map<string, string>([
  ["系統", "#fff"], // 當 tag 為 "系統" 時，使用白色
  ["其他", "#f9cc44"], // 當 tag 為 "其他" 時，使用 #f9cc44
  ["遊戲", "#f76965"] // 當 tag 為 "遊戲" 時，使用 #f76965
]);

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
  // 取出前 10 個字元 (YYYY-MM-DD) 再將 '-' 轉成 '/'
  return dateString.substring(0, 10).replace(/-/g, "/");
};

// 定義一個響應式變數存放新聞列表
const newsList = ref<NewsModel[]>([]); // 初始值為空陣列

/**
 * 取得新聞資料並轉換格式
 */

const fetchNews = async (page = 1) => {
  const response = await getNewsList({
    page,
    pageLimit: paginate.value.pageLimit
  });

  if (response.errorCode === 0) {
    const adaptedList = NewsAdapterService.adaptMany(response.data);
    // 依照 noticeID 由小到大排序
    newsList.value = adaptedList.sort((a, b) => a.noticeID - b.noticeID);
    if (response.paginate) {
      paginate.value = response.paginate;
    }
  }
};

// 元件掛載完成後，呼叫 fetchNews 取得新聞資料
onMounted(() => {
  fetchNews();
});
</script>

<template>
  <div class="container-content">
    <ContainerTitle imgDesktop="title-news.png" imgMobile="title-news-m.png" />
    <NewsNav />
    <div class="news-wrap frame-style">
      <div class="news-bg">
        <div class="news-list">
          <ul>
            <li v-for="news in newsList" :key="news.noticeID">
              <a href="javascript:void(0)" @click="goNewsDetail(news.noticeID)">
                <p>
                  <span :style="{ color: getTagColor(news.tag) }">
                    {{ news.tag }}
                  </span>
                </p>
                <p>{{ news.title }}</p>
                <p>{{ formatDate(news.createdAt) }}</p>
              </a>
            </li>
          </ul>
          <!-- 分頁組件 -->
          <Pagination :paginate="paginate" @pageChange="onPageChange" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
