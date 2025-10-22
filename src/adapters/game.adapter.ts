import { DataAdapter } from "./base";
import { CategoryGameObject } from "@/models/game.modal";
import { OriginGameObject } from "@/types/game.type";
import { GameModal } from "@/models/game.modal";
import { GAME_BG_IMG_MAP } from "@/contants/game";

/**
 * 使用者資訊的資料轉換
 * DataAdapter是一個介面，裡面有兩個方法，分別是 adapt 和 adaptMany。
 * DataAdapter定義好了這個東西會有兩個功能，那兩個功能內的參數和回傳值都是自己定義的。
 * 其中運用了DIP、DI、OCP的概念，有些抽象，需要花一些時間理解。
 */
export class GamesAdapter
  implements DataAdapter<OriginGameObject, CategoryGameObject>
{
  /**
   * 單一資料進行處理 函式內可以改成自己的邏輯
   * {{ apiData }} 是從後端 API 取得的資料
   * {{ CategoryGameObject }} 是轉換後的資料格式
   */
  adapt(apiData: OriginGameObject): CategoryGameObject {
    const returnsObject: CategoryGameObject = {};
    for (const [category, games] of Object.entries(apiData)) {
      // console.log(`類別: ${category}`);
      // 遍歷每個類別中的遊戲
      const processedGames: GameModal[] = games.map((game) => {
        return {
          gameID: game.gameID,
          description: game.description,
          tags: game.tags,
          sort: game.sort,
          iconImage: game.iconImage,
          introduceImage: game.introduceImage,
          youtubeLink: game.youtubeLink,
          backgroundImage:
            game.backgroundImage || GAME_BG_IMG_MAP[game.gameID] || "",
          tagList: game.tagList
        };
      });
      // console.log(processedGames);
      returnsObject[category] = processedGames;
    }
    return returnsObject;
    // 資料處理的部分在這個區塊
    // return {
    //
    // };
  }
}

// 當定義好後，透過 new 來建立一個實例供外部使用
export const GamesAdapterService = new GamesAdapter();
