# 專案 axios 封裝使用說明

本專案已封裝 Axios，提供統一的 API 呼叫方式與錯誤處理機制。
此文件將說明如何正確使用封裝後的 `request` 方法，並提供最佳實踐範例。

---

## 📦 封裝檔案位置

```ts
// 檔案路徑：src/axios.ts
```

內部已封裝：
- axios 基本設定（baseURL / timeout）
- Bearer Token 攔截器（auth）
- 請求與回應資料轉換器（transfer）
- 一般用法 `request.get/post/put/delete`
- 特殊用法 `awaitAxios()`（永遠回傳 then）

---

## ✅ 建議使用的方法

### request.get<T>()
```ts
request.get<ResponseData<UserData>>("/api/player", { playerUID });
```

### request.post<T>()
```ts
request.post<ResponseData<LoginResponse>>("/api/player/login", loginData);
```

> ❗️使用這些封裝後的 `request` 方法，不需要再使用 `as unknown as ...` 強制轉型。
> 型別已透過泛型保證，開發更安全簡潔。

---

## 🧪 舊寫法（請避免）

```ts
// ⚠️ 不建議，需手動轉型，不易維護
axios.post<ResponseData<LoginResponse>>("/api/player/login", data) as unknown as ResponseData<LoginResponse>
```

---

## 🔐 自動處理 Authorization Bearer Token

```ts
// 在 src/interceptors/auth.ts 中攔截
config.headers.Authorization = `Bearer ${token}`
```

當你已登入並存在 LocalStorage 時，axios 請求將自動附帶 JWT Token。

---

## 🧵 特殊情境使用 awaitAxios

```ts
const res = await awaitAxios<ResponseData<UserData>>("GET", "/api/player/info", { playerUID });

if (res.errorCode !== 0) {
  dialogStore.show({ message: [res.errorMessage] });
} else {
  console.log(res.data);
}
```

此方法將「無論成功或錯誤都進入 `.then()`」，可避免 try/catch，大幅簡化流程控制。

---

## 🧩 自定義 API 使用範例

```ts
// user.api.ts
export const getPlayerInfo = async (
  params: GetPlayerInfoRequest
): Promise<ResponseData<UserData>> => {
  return request.get<ResponseData<UserData>>(`/api/player/${params.playerUID}/info`);
};
```

```ts
// 使用 API
const res = await getPlayerInfo({ playerUID: "ABC123" });
if (res.errorCode === 0) {
  console.log(res.data);
}
```

---

## 📌 小結

| 方法 | 是否推薦 | 是否需強轉型 |
|------|-----------|------------------|
| axios 原生 | ❌ 不建議 | ✅ 需 `as unknown as` |
| request.get/post | ✅ 推薦 | ❌ 不需強轉型 |
| awaitAxios | ✅ 特殊情境 | ❌ 自動包裝 |

---

如需協助擴充 API 模組、自動化引入、統一錯誤提示，歡迎聯繫工程團隊。

