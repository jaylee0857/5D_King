<script setup lang="ts">
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import SupportNav from "@/components/pages/_support/SupportNav.vue";
import { supportFeedBack } from "@/apis/support.api";
import { FeedBackModel } from "@/models/support.modal";
import { useDialogStore } from "@/store/dialog.store";
import { errorMessages } from "vue/compiler-sfc";

const dialogStore = useDialogStore(); // 初始化對話視窗 store
const previewVisible = ref(false); // 預覽視窗是否顯示
const previewImageUrl = ref(""); // 預覽圖片的網址

// 表單資料模型初始化
const form = ref<FeedBackModel>({
  name: "",
  phone: "",
  email: "",
  message: "",
  images: []
});

// 錯誤訊息模型初始化
const errors = ref({
  name: "",
  phone: "",
  email: "",
  message: "",
  images: ""
});

// 計算留言字數
const messageLength = computed(() => form.value.message.length);

// ✅ 顯示圖片預覽（點擊圖片檔案名）
const showPreview = (file: File) => {
  if (file?.type.startsWith("image/")) {
    previewImageUrl.value = URL.createObjectURL(file); // 建立預覽網址
    previewVisible.value = true; // 顯示預覽視窗
  }
};

// ✅ 關閉圖片預覽視窗
const closePreview = () => {
  previewVisible.value = false;
  previewImageUrl.value = "";
};

// ✅ 移除指定索引的圖片檔案
const removeImage = (index: number) => form.value.images.splice(index, 1);

// ✅ 驗證表單欄位內容
const validate = () => {
  let isValid = true;
  Object.keys(errors.value).forEach((key) => (errors.value[key] = "")); // 清空所有錯誤訊息

  // 姓名驗證（中英文2~50字）
  if (
    !form.value.name ||
    !/^[\u4e00-\u9fa5a-zA-Z]{2,50}$/.test(form.value.name)
  ) {
    errors.value.name = form.value.name ? "輸入格式有誤" : "請輸入姓名";
    isValid = false;
  }

  // 電話驗證（7~11碼數字）
  if (!form.value.phone || !/^\d{7,11}$/.test(form.value.phone)) {
    errors.value.phone = form.value.phone ? "輸入格式有誤" : "請輸入聯絡電話";
    isValid = false;
  }

  // Email 驗證（長度不超過50 + 格式）
  if (
    !form.value.email ||
    form.value.email.length > 50 ||
    !/^[a-zA-Z0-9._%+-]{1,50}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
      form.value.email
    )
  ) {
    errors.value.email = form.value.email ? "輸入格式有誤" : "請輸入電子信箱";
    isValid = false;
  }

  // 留言驗證（不可超過500字）
  if (!form.value.message || form.value.message.length > 500) {
    errors.value.message = form.value.message
      ? "留言內容不可超過 500 字"
      : "請輸入留言內容";
    isValid = false;
  }

  return isValid;
};

// ✅ 處理使用者選取的檔案（圖片或文件）
const handleFileChange = (e: Event) => {
  const input = e.target as HTMLInputElement; // 取得 input 元素
  const files = input.files; // 取得檔案清單
  if (!files) return;

  // 支援的檔案格式
  const validTypes = [
    "image/png",
    "image/jpeg",
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "text/plain"
  ];

  for (const file of files) {
    if (form.value.images.length >= 5) {
      errors.value.images = "無法選擇超過5個項目";
      break;
    }
    if (!validTypes.includes(file.type)) {
      errors.value.images = `${file.name} : 格式錯誤`;
      break;
    }
    if (file.size > 2 * 1024 * 1024) {
      errors.value.images = `${file.name} : 檔案容量不可超過2MB`;
      break;
    }
    form.value.images.push(file); // 加入合法檔案
  }
};

// ✅ 提交表單資料至 API
const handleSubmit = async () => {
  if (!validate()) return; // 若驗證失敗則不送出

  const payload = { ...form.value, images: [...form.value.images] }; // 建立 payload 傳送資料
  const response = await supportFeedBack(payload); // 呼叫 API

  if (response.errorCode === 0) {
    // 顯示成功提示對話窗
    dialogStore.show({
      title: "提示",
      message: ["感謝您的留言", "我們將儘速回覆"]
    });
    // 清空表單
    form.value = { name: "", phone: "", email: "", message: "", images: [] };
  } else {
    console.log("api失敗:", errorMessages);
  }
};
</script>

<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-service.png"
      imgMobile="title-service-m.png"
    />
    <SupportNav />
    <div class="container-frame frame-style">
      <div class="container-bg">
        <div class="service-head">
          請填寫正確的個人時間和欲詢問的問題，客服人員將在三天內回覆您的問題。
        </div>
        <div class="service-form">
          <div class="service-item">
            <div class="service-input input-style">
              <label for="userName">
                <span>留言者</span>
              </label>
              <div class="input">
                <input
                  type="text"
                  id="userName"
                  placeholder="請輸入姓名"
                  v-model="form.name"
                  maxlength="50"
                />
              </div>
              <p v-if="errors.name" class="error">
                {{ errors.name }}
              </p>
            </div>

            <div class="service-input input-style">
              <label for="userPhone">
                <span>聯絡電話</span>
              </label>
              <div class="input">
                <input
                  type="text"
                  id="userPhone"
                  placeholder="請輸入聯絡電話"
                  v-model="form.phone"
                  maxlength="11"
                />
              </div>
              <p v-if="errors.phone" class="error">
                {{ errors.phone }}
              </p>
            </div>
          </div>
          <div class="service-item">
            <div class="service-input input-style">
              <label for="userMail">
                <span>電子信箱</span>
              </label>
              <div class="input">
                <input
                  type="text"
                  id="userMail"
                  placeholder="請輸入電子信箱"
                  v-model="form.email"
                  maxlength="50"
                />
              </div>
              <p v-if="errors.email" class="error">
                {{ errors.email }}
              </p>
            </div>
          </div>
          <div class="service-item">
            <div class="service-input input-style row">
              <label for="userMsg">
                <span>留言內容</span>
              </label>
              <div class="input">
                <textarea
                  id="userMsg"
                  placeholder="請輸入反饋"
                  v-model="form.message"
                  maxlength="500"
                ></textarea>
                <span class="limit">{{ messageLength }}/500</span>
              </div>
              <p v-if="errors.message" class="error">
                {{ errors.message }}
              </p>
            </div>
          </div>
          <div class="service-upload">
            <div class="input-upload">
              <label for="fileInput">
                <p class="btn-base btn-base-xs"><span>選擇檔案</span><b></b></p>
              </label>
              <input
                type="file"
                id="fileInput"
                class="file-input"
                accept=".jpg, .png, .pdf, .docx, .xlsx, .pptx, .txt"
                multiple
                hidden
                @change="handleFileChange"
              />
              <span class="file-name" v-if="form.images.length > 0">
                <div v-for="(f, index) in form.images" :key="index">
                  <!-- 如果是圖片，加入可點擊事件 -->
                  <span @click="showPreview(f)">
                    {{ f.name }}
                  </span>
                  <button
                    @click="removeImage(index)"
                    class="delete-img"
                    title="刪除"
                  >
                    ✕
                  </button>
                </div>
              </span>

              <p v-if="errors.images" class="error">
                {{ errors.images }}
              </p>
            </div>
          </div>
          <div class="tips">
            <p>(限5張內，圖片單張大小不超過2MB)</p>
          </div>
          <div class="hr-dashed"></div>
          <div class="service-bottom">
            <button
              id="submitBtn"
              class="btn-base btn-blue-lg btn-submit js-submit"
              @click="handleSubmit"
            >
              <span>送出</span><b></b>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="preview-overlay" v-if="previewVisible">
    <div class="preview-center">
      <img :src="previewImageUrl" alt="" class="full-preview" />
      <button class="popup-close close-preview" @click="closePreview"></button>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
