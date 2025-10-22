<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { useSystemStore } from "@/store/system.store";
import QRCodeVue3 from "qrcode-vue3";
import logo from "@/assets/image/logo.png";

const systemStore = useSystemStore();
const router = useRouter();

const qrcodeUrl = `${window.location.origin}/qrcode`;

// 滾動回到頂部
const goToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const urls = computed(() => systemStore.links);

const init = () => {
  systemStore.getLinks();
};

init();
</script>

<template>
  <div class="container-right">
    <div class="rightSidebar-wrap">
      <img
        class="rightSidebar-titleTop"
        :src="getImageUrl('gtitle.png')"
        alt=""
        @click="router.push('/_deposit/deposit')"
      />
      <img
        class="rightSidebar-title"
        :src="getImageUrl('float_btn_01.png')"
        alt=""
        @click="router.push('/_deposit/deposit')"
      />
      <div class="rightSidebar">
        <div class="rightSidebar-box">
          <!-- QR Code -->
          <div class="side-qrcode">
            <!--            <img-->
            <!--              :src="urls.qrcode"-->
            <!--              v-img-fallback="getImageUrl('qrcode.png')"-->
            <!--              alt="QR Code"-->
            <!--            />-->
            <QRCodeVue3
              :width="100"
              :height="100"
              :value="qrcodeUrl"
              :image="logo"
              :qrOptions="{
                typeNumber: 0,
                mode: 'Byte',
                errorCorrectionLevel: 'H'
              }"
              :imageOptions="{
                hideBackgroundDots: false,
                imageSize: 1,
                margin: 0
              }"
              :dotsOptions="{
                type: 'square', // 使用方形點
                color: '#000000' // 黑色點
              }"
              :backgroundOptions="{ color: '#ffffff' }"
              :cornersSquareOptions="{ type: 'square', color: '#000000' }"
              :cornersDotOptions="{ type: 'square', color: '#000000' }"
              fileExt="png"
              myclass="my-qur"
              imgclass="img-qr"
            />
          </div>
          <!-- 下載連結 -->
          <div class="side-download">
            <ul>
              <li>
                <a :href="urls.ios" target="_blank" class="js-ios">
                  <img
                    :src="getImageUrl('download-ios.png')"
                    alt="下載 iOS 版"
                  />
                </a>
              </li>
              <li>
                <a :href="urls.android" target="_blank" class="js-android">
                  <img
                    :src="getImageUrl('download-android.png')"
                    alt="下載 Android 版"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <!-- 社群連結 -->
        <div class="side-social">
          <ul>
            <li>
              <a :href="urls.facebook" target="_blank">
                <img :src="getImageUrl('icon-facebook.png')" alt="Facebook" />
              </a>
            </li>
            <li>
              <a :href="urls.instagram" target="_blank">
                <img :src="getImageUrl('icon-instagram.png')" alt="Instagram" />
              </a>
            </li>
            <li>
              <a :href="urls.youtube" target="_blank">
                <img :src="getImageUrl('icon-youtube.png')" alt="YouTube" />
              </a>
            </li>
            <li>
              <a :href="urls.line" target="_blank">
                <img :src="getImageUrl('icon-line.png')" alt="LINE" />
              </a>
            </li>
            <li>
              <a :href="urls.tiktok" target="_blank">
                <img :src="getImageUrl('icon-tiktok.png')" alt="TikTok" />
              </a>
            </li>
            <li>
              <a href="https://www.threads.net/?hl=zh-tw" target="_blank">
                <img :src="getImageUrl('icon-t.png')" alt="TikTok" />
              </a>
            </li>
          </ul>
        </div>
        <img
          @click="goToTop"
          class="rightSidebar-footer"
          :src="getImageUrl('up-btn.png')"
          alt=""
        />
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
:deep(.my-qur) {
  width: 100px;
  height: 100px;
  padding: 4px;
  background: #ffffff;
  border-radius: 4px;
  overflow: hidden;
}
</style>
