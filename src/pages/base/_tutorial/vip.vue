<script setup lang="ts">
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import TutorialNav from "@/components/pages/_tutorial/TutorialNav.vue";
// 設定當前選中的 tab，預設為 0 (對應 "VIP 權利")
const activeTab = ref(0);

// 切換 tab 的函式
const setActiveTab = (index: number) => {
  activeTab.value = index;
};
</script>

<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-teach.png"
      imgMobile="title-teach-m.png"
    />
    <TutorialNav />
    <div class="container-frame frame-style padding-x-0">
      <div class="tabs-wrap">
        <div class="tabs-overflow">
          <div class="tabs-list full">
            <button
              class="btn-base btn-gray-lg"
              :class="{ 'is-active': activeTab === 0 }"
              @click="setActiveTab(0)"
            >
              <span>VIP權利</span><b></b>
            </button>

            <button
              class="btn-base btn-gray-lg"
              :class="{ 'is-active': activeTab === 1 }"
              @click="setActiveTab(1)"
            >
              <span>VIP說明</span><b></b>
            </button>
          </div>
        </div>
      </div>
      <div class="tabs-content" :class="{ 'is-active': activeTab === 0 }">
        <div class="table-wrap">
          <div class="table-overflow">
            <table>
              <tr>
                <th>項目</th>
                <th>VIP0</th>
                <th>VIP1</th>
                <th>VIP2</th>
                <th>VIP3</th>
                <th>VIP4</th>
                <th>VIP5</th>
                <th>VIP6</th>
              </tr>
              <tr>
                <td>綁定手機門號</td>
                <td>-</td>
                <td>✓</td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
              </tr>
              <tr>
                <td>近兩個月儲值</td>
                <td>-</td>
                <td>首儲</td>
                <td>$1,000</td>
                <td>$5,000</td>
                <td>$10,000</td>
                <td>$12,500</td>
                <td>$15,000</td>
              </tr>
              <tr>
                <td>近兩個月押注額</td>
                <td>-</td>
                <td>-</td>
                <td>500萬</td>
                <td>2500萬</td>
                <td>5000萬</td>
                <td>6250萬</td>
                <td>7500萬</td>
              </tr>
              <tr>
                <td>會員期限</td>
                <td>永久</td>
                <td>永久</td>
                <td>30天</td>
                <td>30天</td>
                <td>30天</td>
                <td>30天</td>
                <td>30天</td>
              </tr>
              <tr>
                <td>單日贈禮額度</td>
                <td>-</td>
                <td>10萬</td>
                <td>50萬</td>
                <td>100萬</td>
                <td>300萬</td>
                <td>500萬</td>
                <td>無限</td>
              </tr>
              <tr>
                <td>贈禮手續費</td>
                <td>-</td>
                <td>1.5%</td>
                <td>1.4%</td>
                <td>1.3%</td>
                <td>1.2%</td>
                <td>1.1%</td>
                <td>1.0%</td>
              </tr>
              <tr>
                <td>機臺保留時間</td>
                <td>-</td>
                <td>24H</td>
                <td>24H</td>
                <td>24H</td>
                <td>24H</td>
                <td>24H</td>
                <td>24H</td>
              </tr>
              <tr>
                <td>限定儲值優惠</td>
                <td>-</td>
                <td>✓</td>
                <td>✓</td>
                <td>✓</td>
                <td>✓</td>
                <td>✓</td>
                <td>✓</td>
              </tr>
              <tr>
                <td>搶先體驗新遊戲</td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td>前2天</td>
                <td>前3天</td>
                <td>前5天</td>
              </tr>
              <tr>
                <td>押注上限額外提高</td>
                <td>-</td>
                <td>-</td>
                <td>500</td>
                <td>2,000</td>
                <td>3,000</td>
                <td>5,000</td>
                <td>5,000</td>
              </tr>
              <tr class="rwd-hide">
                <td colspan="8"></td>
              </tr>
            </table>
          </div>
        </div>
      </div>
      <div class="tabs-content" :class="{ 'is-active': activeTab === 1 }">
        <div class="container-bg">
          <div class="container-article">
            <h2><strong>如何提升VIP</strong></h2>
            <p>
              1、玩家透過儲值或遊戲中進行押注，達成任一條件即可提升至對應的VIP階級
            </p>
            <p>2、VIP1可透過綁定手機門號、首儲即可獲得永久資格</p>
            <p><br /></p>
            <h2><strong>VIP期限</strong></h2>
            <p>
              1、系統將自動計算玩家在近2個月的儲值金額或累積押注，取兩者中最高者判定之
            </p>
            <p>
              2、儲值金額或累積押注若達成下一階VIP資格門檻則立即生效。並享有為期30日該VIP階級的權益，直至VIP到期日
            </p>
            <p>
              舉例：玩家A在3/20儲值1000元，可升級到VIP2，於3/31再度儲值4000元，滿足VIP3資格條件，立即升等為VIP3
            </p>
            <p>3、VIP0、VIP1資格永久有效</p>
            <p><br /></p>
            <h2><strong>VIP週期</strong></h2>
            <p>
              VIP週期計算方式為，前月1日至當月完整月進行儲值、押注，一旦達成VIP資格則立即擁有30日的VIP權益；若VIP資格到期時，系統將自動判斷前一個月與當月的累積儲值、累積押注額，並調整為對應的VIP資格
            </p>
            <p><br /></p>
            <p>
              舉例：玩家A在3/20儲值1000元，其判斷區間為2/1至3月當下，故立即升級到VIP2，若期間並未累積任何升級條件，30日過後於4/19重新判斷，故玩家A維持在VIP2。
            </p>
            <p>
              VIP2資格於5/19到期並於4/1至5月當下重新判斷玩家A的VIP資格，因期間並未累積任何升級條件，故玩家A降級為VIP1
            </p>
            <p><br /></p>
            <h2><strong>贈禮手續費</strong></h2>
            <p>
              VIP1以上玩家可以享有贈禮手續費減免優惠，VIP階級越高，手續費減免優惠也越多
            </p>
            <p><br /></p>
            <h2><strong>機台保留</strong></h2>
            <p>VIP1以上玩家享有機台保留之權益</p>
            <p>1、每款遊戲皆能保留一台機台(不包含刮刮樂及多人遊戲)</p>
            <p>2、伺服器維護期間，機台保留時間暫停計算</p>
            <p>
              3、機台保留機制為善意服務，如因玩家裝置連線異常或斷線，則系統不予以提供此服務
            </p>
            <p><br /></p>
            <h2><strong>限定儲值優惠</strong></h2>
            <p>VIP1以上玩家可以享有VIP限定儲值優惠，VIP越高優惠也越來越多喔</p>
            <p><br /></p>
            <h2><strong>搶先體驗新遊戲</strong></h2>
            <p>
              無敵娛樂王會定期推出最新遊戲供玩家娛樂，VIP4以上玩家可以搶先體驗新遊戲
            </p>
            <p><br /></p>
            <h2><strong>押注上限額外提高</strong></h2>
            <p>
              VIP2以上玩家可以額外提高押注額，VIP階級越高，額外提升押注額也越多
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
