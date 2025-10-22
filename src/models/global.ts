// 📌 子選單類型
export interface SubMenuItem {
  title: string; // 子選單標題
  link: string; // 子選單對應的網址
}

// 📌 主選單類型
export interface MenuItem {
  title: string; // 選單標題
  link?: string; // 選單對應的網址（可選）
  path?: string; // Vue Router 導航路徑（可選）
  subMenu?: SubMenuItem[]; // 子選單（可選）
}
