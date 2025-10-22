import {
  userLogin,
  getPlayerInfoByUID,
  updatePlayerName,
  sendBindPhoneCode,
  bindPhone,
  sendBindEmailCode,
  bindEmail,
  updateBirthday,
  updatePassword
} from "@/apis/user.api";
import {
  LoginRequest,
  UpdatePlayerNameRequest,
  BindPhoneSendCodeRequest,
  BindPhoneRequest,
  SendBindEmailCodeRequest,
  SendBindEmailCodeResponse,
  BindEmailRequest,
  UpdateBirthdayRequest,
  UpdatePasswordRequest
} from "@/types/user.type";
import { UserDataModel } from "@/models/user.model";
import storage from "store2";
import { userAdapterService } from "@/adapters/user.adapter";
import { useDialogStore } from "@/store/dialog.store";
import { useRouter } from "vue-router";
import { ResponseData } from "@/types/global";

interface UserState {
  isLogin: boolean;
  userData: UserDataModel;
}

export const useUserStore = defineStore("user", () => {
  const state: UserState = reactive({
    isLogin: false,
    userData: {
      playerUID: "",
      playerName: "",
      vipLevel: -1,
      level: -1,
      gameCoin: -1,
      phone: "",
      email: "",
      birthday: "",
      renameTimes: 0
    }
  });
  const dialogStore = useDialogStore();
  const router = useRouter();
  const onLogin = async (payload: LoginRequest): Promise<boolean> => {
    const loginRes = await userLogin(payload);

    console.log(loginRes, "loginRes");

    if (loginRes.errorCode !== 0) {
      dialogStore.show({
        title: "提示",
        message: [loginRes.errorMessage] // 傳入錯誤訊息，支援多行（陣列）
        // 沒有 confirmText、btnAction、link → 表示純提示（無按鈕）
      });
      return false;
    }

    state.isLogin = true;

    // 使用 Object.assign 來確保 `state.userData` 不會失去響應式
    Object.assign(state.userData, userAdapterService.adapt(loginRes.data));

    console.log(state.userData);

    // 存入 Token
    storage.session.set("token", loginRes.data.token);
    storage.session.set("playerUID", loginRes.data.playerUID);

    return true;
  };

  const onLogout = async (showDialog: boolean = true) => {
    state.isLogin = false;
    storage.session.remove("token");
    storage.session.remove("playerUID");
    // 清空使用者資料
    Object.assign(state.userData, {
      playerUID: "",
      playerName: "",
      vipLevel: -1,
      level: -1,
      gameCoin: -1,
      phone: "",
      email: "",
      birthday: ""
    });
    await router.replace({ path: "/" });
    if (showDialog) {
      dialogStore.show({
        title: "提示",
        message: ["登出成功"]
      });
    }
  };

  const refreshUserState = async (): Promise<boolean> => {
    // 嘗試從 storage 獲取 token 和 playerUID
    const token = storage.session.get("token");
    const playerUID = storage.session.get("playerUID");
    // console.log(token, playerUID);
    // 檢查是否有 token 和 playerUID，沒有則返回 false
    if (!token || !playerUID) {
      console.log("no token or playerUID");
      // dialogStore.show({
      //   title: "提示",
      //   message: ["請先登入才能繼續"]
      // });
      return false; // 如果沒有登入資料，返回 false
    }

    // 使用 getPlayerInfoByUID 請求來確認資料有效性
    const userDataRes = await getPlayerInfoByUID({
      playerUID: playerUID
    });

    if (userDataRes.errorCode === 0) {
      // 資料有效，更新 state
      state.isLogin = true;
      state.userData.playerUID = playerUID; // 更新 playerUID
      Object.assign(state.userData, userDataRes.data); // 更新其他資料
      return true; // 資料有效，返回 true
    } else {
      // 資料無效或有錯誤，顯示錯誤訊息並返回 false
      // dialogStore.show({
      //   title: "錯誤",
      //   message: [userDataRes.errorMessage || "無法獲取使用者資料"]
      // });
      return false;
    }
  };
  const updatePlayerNameAction = async (
    payload: UpdatePlayerNameRequest
  ): Promise<boolean> => {
    // 🔗 呼叫 updatePlayerName API，傳入 payload（例如：{ playerName: '小明' }）
    const res = await updatePlayerName(payload);

    // ✅ 回傳成功
    if (res.errorCode === 0) {
      await refreshUserState(); // 更新使用者資料
      return true;
    }

    // ❌ 回傳失敗，顯示錯誤訊息
    dialogStore.show({
      title: "提示",
      message: [res.errorMessage || "名稱更新失敗"]
    });
    return false;
  };
  // 📤 發送手機驗證碼

  const sendPhoneCodeAction = async (
    payload: BindPhoneSendCodeRequest
  ): Promise<boolean> => {
    const res = await sendBindPhoneCode(payload); // 傳入整個 payload 物件

    if (res.errorCode === 0 && res.data.success) {
      return true;
    }

    dialogStore.show({
      title: "提示",
      message: [res.errorMessage || "發送驗證碼失敗"]
    });
    return false;
  };

  // 📥 綁定手機號碼
  const bindPhoneAction = async (
    payload: BindPhoneRequest
  ): Promise<boolean> => {
    const res = await bindPhone(payload);

    if (res.errorCode === 0) {
      await refreshUserState(); // 綁定成功後刷新使用者狀態
      return true;
    }

    dialogStore.show({
      title: "提示",
      message: [res.errorMessage || "綁定手機失敗"]
    });
    return false;
  };
  // 發送驗證碼
  const sendBindEmailCodeAction = async (
    payload: SendBindEmailCodeRequest
  ): Promise<ResponseData<SendBindEmailCodeResponse> | null> => {
    const res = await sendBindEmailCode(payload); // 回傳 ResponseData 包裝的資料
    if (res.errorCode !== 0) {
      dialogStore.show({ title: "錯誤", message: [res.errorMessage] });
      return null;
    }
    return res; // 正確回傳型別
  };

  // 綁定信箱
  const bindEmailAction = async (
    payload: BindEmailRequest
  ): Promise<boolean> => {
    const res = await bindEmail(payload);
    if (res.errorCode !== 0) {
      dialogStore.show({ title: "錯誤", message: [res.errorMessage] });
      return false;
    }
    await refreshUserState(); // ✅ 綁定成功後更新狀態
    return true;
  };
  const updateBirthdayAction = async (
    payload: UpdateBirthdayRequest
  ): Promise<boolean> => {
    const res = await updateBirthday(payload);

    if (res.errorCode === 0) {
      await refreshUserState();
      return true;
    } else {
      dialogStore.show({
        title: "錯誤",
        message: [res.errorMessage || "生日更新失敗"]
      });
      return false;
    }
  };
  const updatePasswordAction = async (
    payload: UpdatePasswordRequest
  ): Promise<boolean> => {
    const res = await updatePassword(payload); // 傳入整個物件 payload

    if (res.errorCode === 0) {
      return true;
    } else {
      dialogStore.show({
        title: "錯誤",
        message: [res.errorMessage || "密碼更新失敗"]
      });
      return false;
    }
  };

  return {
    state,
    onLogin,
    onLogout,
    refreshUserState,
    updatePlayerNameAction,
    sendPhoneCodeAction,
    bindPhoneAction,
    sendBindEmailCodeAction,
    bindEmailAction,
    updateBirthdayAction,
    updatePasswordAction
  };
});

// 📦 定義一個名為 "forgetPassword" 的 Pinia store
export const useForgetPasswordStore = defineStore("forgetPassword", () => {
  const forgetPasswordToken = ref();

  return {
    forgetPasswordToken
  };
});
