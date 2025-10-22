import { getImageUrl } from "@/utils/getImageUrl";
import { FakeHotGameItem } from "@/models/game.modal";

export const GAME_BG_IMG_MAP = {
  8004: getImageUrl("example/game1-m.jpg"), // 金好中
  7006: getImageUrl("example/game1-m.jpg"), // 火箭
  7002: getImageUrl("example/game5-m.jpg"), // 怪獸大進擊
  6017: getImageUrl("example/game2-m.jpg"), // 五福好運
  6005: getImageUrl("example/game1-m.jpg"), // 甜點美男
  6011: getImageUrl("example/game4-m.jpg"), // 我是魔龍
  6019: getImageUrl("example/game3-m.jpg"), // 辣椒派對
  6015: getImageUrl("example/game1-m.jpg"), // 神燈奇譚
  6014: getImageUrl("example/game1-m.jpg"), // 海底派對
  6001: getImageUrl("example/game1-m.jpg"), // 龍族聖域
  6018: getImageUrl("example/game1-m.jpg"), // 精靈寶藏
  6008: getImageUrl("example/game1-m.jpg"), // 埃及傳說
  6027: getImageUrl("example/game1-m.jpg"), // 淘金寶藏
  7003: getImageUrl("example/game1-m.jpg"), // 一觸即發
  8003: getImageUrl("example/game1-m.jpg"), // 瘋狂賓果
  8002: getImageUrl("example/game1-m.jpg"), // 獎金大本贏
  8001: getImageUrl("example/game1-m.jpg") // 超級777
};

// 建立一個陣列，包含六個遊戲資料
export const FAKE_HOT_GAME_LIST: FakeHotGameItem[] = [
  {
    title: "啟動火箭衝太空，贏取豐富獎勵", // 第1個遊戲標題
    description: "火箭升空轉不停，獎金無限疊加！", // 第1個遊戲描述
    image: getImageUrl("homeGame/homeGame1.png") // 第1個遊戲圖片
  },
  {
    title: "巨獸襲城風雲再起，刺激無限爆分", // 第2個遊戲標題
    description: "城市陷入危機，怪獸橫掃全場！", // 第2個遊戲描述
    image: getImageUrl("homeGame/homeGame2.png") // 第2個遊戲圖片
  },
  {
    title: "跟著綠帽精靈，尋找金幣大獎", // 第3個遊戲標題
    description: "跟著綠帽精靈，尋找金幣大獎", // 第3個遊戲描述（跟標題一樣）
    image: getImageUrl("homeGame/homeGame3.png") // 第3個遊戲圖片
  },
  {
    title: "召喚神燈精靈，實現你的夢想", // 第4個遊戲標題
    description: "神燈一擦驚喜現，連線超豐收華麗夢幻！", // 第4個遊戲描述
    image: getImageUrl("homeGame/homeGame4.png") // 第4個遊戲圖片
  },
  {
    title: "可愛萌犬大進擊，骨頭獎勵超豐富", // 第5個遊戲標題
    description: "超可愛動畫風，玩法輕鬆又趣味", // 第5個遊戲描述
    image: getImageUrl("homeGame/homeGame5.png") // 第5個遊戲圖片
  },
  {
    title: "穿越秦朝戰沙場，霸業由你開創", // 第6個遊戲標題
    description: "一統天下征戰路，財富掌握手中", // 第6個遊戲描述
    image: getImageUrl("homeGame/homeGame6.png") // 第6個遊戲圖片
  }
];
