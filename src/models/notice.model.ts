export interface NewsModel {
  noticeID: number;
  title: string;
  tag: string;
  createdAt: string;
  endTime: string;
}
export interface NewsDetailModel {
  noticeID: number;
  tag: string;
  title: string;
  content: string;
  startTime: string;
  endTime: string;
  createdAt: string;
  prevID: null | number;
  nextID: number;
}
