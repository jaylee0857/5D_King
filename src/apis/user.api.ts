import { request } from "@/axios";
import { ResponseData } from "@/types/global";
import {
  LoginRequest,
  LoginResponse,
  ForgetPasswordSendCodeResponse,
  ForgotPasswordTokenResponse,
  ForgetPasswordSendCodeRequest,
  ForgetPasswordResponse,
  UserDataResponse,
  ChangePasswordRequest,
  ChangePasswordResponse,
  GetPlayerInfoRequest,
  UpdatePlayerNameRequest,
  UpdatePlayerNameResponse,
  BindPhoneSendCodeRequest,
  BindPhoneSendCodeResponse,
  BindPhoneRequest,
  BindPhoneResponse,
  SendBindEmailCodeRequest,
  SendBindEmailCodeResponse,
  BindEmailRequest,
  BindEmailResponse,
  UpdateBirthdayRequest,
  UpdateBirthdayResponse,
  UpdatePasswordRequest,
  UpdatePasswordResponse,
  PlayerInfoByNameResponse,
  FavoritePlayerResponse,
  UpdateFavoritePlayerRequest,
  UpdateFavoritePlayerResponse,
  FollowerListResponse
} from "@/types/user.type";

// 📌 玩家登入 API
export const userLogin = async (
  loginData: LoginRequest
): Promise<ResponseData<LoginResponse>> => {
  return request.post<ResponseData<LoginResponse>>(
    "/api/player/login/account",
    loginData
  );
};

// 📌 玩家資訊 API（透過 playerUID 取得）
export const getPlayerInfoByUID = async (
  params: GetPlayerInfoRequest
): Promise<ResponseData<UserDataResponse>> => {
  return request.get<ResponseData<UserDataResponse>>(
    `/api/player/${params.playerUID}/info`
  );
};

// 📌 忘記密碼傳送簡訊驗證碼
export const ForgetPasswordSendCode = async (
  forgetPasswordSMS: ForgetPasswordSendCodeRequest
): Promise<ResponseData<ForgetPasswordSendCodeResponse>> => {
  return request.post<ResponseData<ForgetPasswordSendCodeResponse>>(
    "/api/player/forget_password/send_sms_code",
    forgetPasswordSMS
  );
};

// 📌 忘記密碼驗證帳號資訊
export const ForgetPassword = async (
  forgetPassword: ForgetPasswordResponse
): Promise<ResponseData<ForgotPasswordTokenResponse>> => {
  return request.post<ResponseData<ForgotPasswordTokenResponse>>(
    "/api/player/forget_password",
    forgetPassword
  );
};

// 📌 變更新密碼
export const ChangePassword = async (
  changePassword: ChangePasswordRequest
): Promise<ResponseData<ChangePasswordResponse>> => {
  return request.post<ResponseData<ChangePasswordResponse>>(
    "/api/player/forget_password/change",
    changePassword
  );
};

// ✅ 更新玩家名稱 API
export const updatePlayerName = async (
  data: UpdatePlayerNameRequest
): Promise<ResponseData<UpdatePlayerNameResponse>> => {
  return request.put<ResponseData<UpdatePlayerNameResponse>>(
    "/api/player/update_name",
    data
  );
};

// 📌 POST - 發送手機驗證碼
export const sendBindPhoneCode = async (
  data: BindPhoneSendCodeRequest
): Promise<ResponseData<BindPhoneSendCodeResponse>> => {
  return request.post("/api/player/bind_phone/send_code", data);
};

// 📌 PUT - 綁定手機
export const bindPhone = async (
  data: BindPhoneRequest
): Promise<ResponseData<BindPhoneResponse>> => {
  return request.put("/api/player/bind_phone", data);
};

// 發送綁定 Email 驗證碼
export const sendBindEmailCode = async (
  data: SendBindEmailCodeRequest
): Promise<ResponseData<SendBindEmailCodeResponse>> => {
  return request.post<ResponseData<SendBindEmailCodeResponse>>(
    "/api/player/bind_email/send_code",
    data
  );
};

// 綁定 Email 地址
export const bindEmail = async (
  data: BindEmailRequest
): Promise<ResponseData<BindEmailResponse>> => {
  return request.put<ResponseData<BindEmailResponse>>(
    "/api/player/bind_email",
    data
  );
};

// ✅ 發送更新生日的 API
export const updateBirthday = (
  payload: UpdateBirthdayRequest
): Promise<ResponseData<UpdateBirthdayResponse>> => {
  return request.put("/api/player/update_birthday", payload);
};

export const updatePassword = (
  data: UpdatePasswordRequest
): Promise<ResponseData<UpdatePasswordResponse>> => {
  return request.put<ResponseData<UpdatePasswordResponse>>(
    "/api/player/password",
    data
  );
};

export const getPlayerInfoByName = async (
  playerName: string
): Promise<ResponseData<PlayerInfoByNameResponse>> => {
  return request.get<ResponseData<PlayerInfoByNameResponse>>(
    "/api/player/info/by_name",
    {
      params: { playerName }
    }
  );
};

// 📌 取得常用名單列表
export const getFavoritePlayerList = async () => {
  return request.get<ResponseData<FavoritePlayerResponse[]>>(
    "/api/player/favorite/list"
  );
};

// 📌 設定常用名單狀態（加入/移除）
export const updateFavoritePlayer = async (
  payload: UpdateFavoritePlayerRequest
): Promise<UpdateFavoritePlayerResponse> => {
  return request.put<UpdateFavoritePlayerResponse>(
    "/api/player/favorite",
    payload
  );
};

// 📌 取得關注列表 API
export const getFollowers = async (): Promise<FollowerListResponse> => {
  return request.get<FollowerListResponse>("/api/player/followers");
};
