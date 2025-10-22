import { validationRules } from "@/utils/validationRules";
import { useDialogStore } from "@/store/dialog.store";

/**
 * 驗證欄位是否符合規則，若錯誤則自動顯示 dialog 提示
 * @param key 驗證規則 key，例如 "account"、"password"
 * @param value 欲驗證的欄位值
 * @returns 是否通過驗證（true: 通過, false: 錯誤並顯示提示）
 */
export const validateFieldAndNotice = (
  key: keyof typeof validationRules,
  value: string
): boolean => {
  const dialogStore = useDialogStore();
  const ruleSet = validationRules[key];
  const val = value.trim();

  // 1️⃣ 未輸入
  if (!val) {
    dialogStore.show({
      title: "提示",
      message: [`請輸入${ruleSet.name}`]
    });
    return false;
  }

  // 2️⃣ 長度限制
  if (
    (ruleSet.minLength && val.length < ruleSet.minLength) ||
    (ruleSet.maxLength && val.length > ruleSet.maxLength)
  ) {
    dialogStore.show({
      title: "提示",
      message: [
        `${ruleSet.name}長度需為 ${ruleSet.minLength}~${ruleSet.maxLength} 字`
      ]
    });
    return false;
  }

  // 3️⃣ 禁用非 ASCII（如中文、全形符號） → 只針對 email 驗證
  if (key === "email" && /[^\u0020-\u007E]/.test(val)) {
    dialogStore.show({
      title: "提示",
      message: ["信箱不得包含中文或全形字元"]
    });
    return false;
  }

  // 4️⃣ 正規表達式格式檢查
  if (ruleSet.rule && !ruleSet.rule.test(val)) {
    dialogStore.show({
      title: "提示",
      message: [ruleSet.description]
    });
    return false;
  }

  return true; // ✅ 通過驗證
};
