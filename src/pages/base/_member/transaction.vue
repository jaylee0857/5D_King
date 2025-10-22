<script setup lang="ts">
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import MemberNav from "@/components/pages/_member/MemberNav.vue";
import Pagination from "@/components/common/Pagination.vue";
import { PaginationModel } from "@/models/common.modal";
import { useModalStore } from "@/store/modal.store";
import { thousandSeparator } from "@/utils/ThousandSeparator";
import { getStoreRecord, getGiftRecord } from "@/apis/transaction.api";
import { StoreRecord, GiftRecord } from "@/types/transaction.type";
import {
  StoreRecordAdapterService,
  GiftRecordAdapterService
} from "@/adapters/transaction.adapter";
import { getImageUrl } from "@/utils/getImageUrl";
import { formatDate } from "@/utils/date"; // 路徑依你專案為準
const modalStore = useModalStore();
const activeTab = ref(0);

// 切換選單的方法
const switchTab = (index: number) => {
  activeTab.value = index;
  paginate.value.page = 1; // 重設頁數
  fetchRecord(); // 重新呼叫對應 API
};

// 樣式條件判斷，回傳是否加上 is-active
const isActive = (index: number) =>
  activeTab.value === index ? "is-active" : "";

// 分頁資訊
const paginate = ref<PaginationModel>({
  page: 1,
  pageLimit: 10,
  totalPages: 1,
  totalCount: 0
});

// 資料列表
const storeList = ref<StoreRecord[]>([]);
const giftList = ref<GiftRecord[]>([]);

// 換頁事件處理
const onPageChange = async (newPage: number) => {
  paginate.value.page = newPage;

  const payload = {
    page: paginate.value.page,
    pageLimit: paginate.value.pageLimit
  };

  if (activeTab.value === 0) {
    // 🔁 呼叫商城紀錄
    const response = await getStoreRecord(payload);
    if (response.errorCode === 0) {
      storeList.value = StoreRecordAdapterService.adaptMany(response.data); // ✅ 用 adapter 處理
      if (response.paginate) paginate.value = response.paginate;
    }
  } else {
    // 🔁 呼叫禮物紀錄
    const response = await getGiftRecord(payload);
    if (response.errorCode === 0) {
      giftList.value = GiftRecordAdapterService.adaptMany(response.data); // ✅ 用 adapter 處理
      if (response.paginate) paginate.value = response.paginate;
    }
  }
};

// 根據 tab 動態呼叫對應 API
const fetchRecord = async () => {
  const payload = {
    page: paginate.value.page,
    pageLimit: paginate.value.pageLimit
  };

  if (activeTab.value === 0) {
    // 🎯 呼叫商城 API
    const response = await getStoreRecord(payload);
    if (response.errorCode === 0) {
      // ✅ 使用中介層轉換格式
      storeList.value = StoreRecordAdapterService.adaptMany(response.data);

      // ✅ 更新分頁資訊
      if (response.paginate) paginate.value = response.paginate;
    }
  } else {
    // 🎯 呼叫禮物 API
    const response = await getGiftRecord(payload);
    if (response.errorCode === 0) {
      // ✅ 使用中介層轉換格式
      giftList.value = GiftRecordAdapterService.adaptMany(response.data);

      // ✅ 更新分頁資訊
      if (response.paginate) paginate.value = response.paginate;
    }
  }
};

onMounted(() => {
  fetchRecord();
});
</script>

<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-member.png"
      imgMobile="title-member-m.png"
    />
    <MemberNav />
    <div class="container-frame frame-style">
      <div class="tabs-wrap">
        <div class="tabs-overflow">
          <div class="tabs-list full">
            <button
              class="btn-base btn-gray-lg"
              :class="isActive(0)"
              @click="switchTab(0)"
            >
              <span>金幣記錄</span><b></b>
            </button>
            <button
              class="btn-base btn-gray-lg"
              :class="isActive(1)"
              @click="switchTab(1)"
            >
              <span>贈禮記錄</span><b></b>
            </button>
          </div>
        </div>
      </div>

      <!-- 金幣記錄內容 -->
      <div class="tabs-content" :class="isActive(0)">
        <div class="container-bg">
          <div class="container-tips">顯示7日內記錄</div>
          <div class="flex-wrap">
            <div class="flex-overflow">
              <div class="flex-main">
                <div class="flex-head">
                  <div class="f-1">日期</div>
                  <div class="f-1">類型</div>
                  <div class="f-1">金幣</div>
                </div>
                <div v-if="storeList.length > 0">
                  <div
                    class="flex-row"
                    v-for="(item, index) in storeList"
                    :key="index"
                  >
                    <div class="f-1">
                      <span>{{
                        formatDate(item.dateTime, "MM/dd HH:mm")
                      }}</span>
                    </div>
                    <div class="f-1">
                      <span>{{ item.type }}</span>
                    </div>
                    <div class="f-1">
                      <span class="formatNum">{{
                        thousandSeparator(item.gameCoin)
                      }}</span>
                    </div>
                  </div>
                </div>
                <div v-else class="no-data">尚無任何記錄</div>
              </div>
              <Pagination :paginate="paginate" @pageChange="onPageChange" />
            </div>
          </div>
        </div>
      </div>

      <!-- 贈禮記錄內容 -->
      <div class="tabs-content" :class="isActive(1)">
        <div class="container-bg">
          <div class="container-tips">顯示7日內記錄</div>
          <div class="flex-wrap gift">
            <div class="flex-overflow">
              <div class="flex-main">
                <div class="flex-head">
                  <div class="f-1">贈禮時間</div>
                  <div class="f-1">類型</div>
                  <div class="f-1">對象</div>
                  <div class="f-0"></div>
                </div>
                <div v-if="giftList.length > 0">
                  <div
                    class="flex-row"
                    v-for="(item, index) in giftList"
                    :key="index"
                  >
                    <div class="f-1">
                      <span>{{
                        formatDate(item.dateTime, "MM/dd HH:mm")
                      }}</span>
                    </div>
                    <div class="f-1">
                      <div
                        :class="item.type === '贈禮' ? 'gift-sent' : 'gift-got'"
                      >
                        <img
                          v-if="item.type === '贈禮'"
                          :src="getImageUrl('gift-sent.svg')"
                          alt=""
                        />
                        <img v-else :src="getImageUrl('gift-got.svg')" alt="" />
                        <span>{{ item.type }}</span>
                      </div>
                    </div>
                    <div class="f-1">
                      <span>{{ item.otherSideName || item.otherSideID }}</span>
                    </div>
                    <div class="f-0">
                      <button
                        @click="
                          modalStore.openModal(
                            'transaction/DetailModal',
                            item.transactionID
                          )
                        "
                        class="btn-base btn-base-xs"
                      >
                        <span>詳細</span><b></b>
                      </button>
                    </div>
                  </div>
                </div>
                <div v-else class="no-data">尚無任何記錄</div>
              </div>
              <Pagination :paginate="paginate" @pageChange="onPageChange" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.no-data {
  text-align: center;
  padding: 20px 0;
  color: #999;
  font-size: 14px;
}
</style>
