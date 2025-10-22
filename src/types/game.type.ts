export interface GameResponseList {
  gameID: number;
  description: string;
  tags: string;
  sort: number;
  iconImage: string;
  introduceImage: string;
  youtubeLink: string;
  backgroundImage: string;
  tagList: string[];
}

export interface OriginGameObject {
  [category: string]: GameResponseList[];
}

export type GameResponse = Record<string, GameResponseList[]>;
