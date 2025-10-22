export interface GameModal {
  gameID: number;
  description: string;
  tags: string;
  sort: number;
  iconImage: string;
  introduceImage: string;
  youtubeLink: string;
  backgroundImage: string;
  tagList?: string[];
}

export interface CategoryGameObject {
  [category: string]: GameModal[];
}

// 定義一個 HotGameItem 型別，描述每一個物件的資料結構
export interface FakeHotGameItem {
  title: string; // 遊戲標題
  description: string; // 遊戲描述
  image: string; // 遊戲圖片路徑
}
