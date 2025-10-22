export const detectDevice = (): "ios" | "android" | "pc" | "unknown" => {
  // 取得用戶代理字串
  const userAgent =
    navigator.userAgent || navigator.vendor || (window as any).opera || "";

  // 檢查是否為iOS設備
  if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
    return "ios";
  }

  // 檢查是否為Android設備
  if (/android/i.test(userAgent)) {
    return "android";
  }

  // 檢查是否為PC（非行動裝置）
  // 一般來說，如果不是移動設備，我們假定它是PC
  if (
    !/Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      userAgent
    )
  ) {
    return "pc";
  }

  // 如果都不是，返回unknown
  return "unknown";
};
