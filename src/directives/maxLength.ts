import { validationRules } from "@/utils/validationRules";
export default {
  mounted(el: HTMLInputElement, binding: any) {
    const ruleKey = binding.value as keyof typeof validationRules;
    const rule = validationRules[ruleKey];

    if (!rule || !rule.maxLength) return;

    el.addEventListener("input", () => {
      let raw = el.value;

      // ✅ 1. 移除所有空格（半形與全形）
      raw = raw.replace(/\s/g, "");

      // ✅ 2. email 限制只能輸入 ASCII 字元
      if (ruleKey === "email") {
        raw = raw.replace(/[^\u0020-\u007E]/g, "");
      }

      // ✅ 3. verifyCode 限制只能輸入英數（不含中文、特殊字元）
      if (ruleKey === "verifyCode") {
        raw = raw.replace(/[^a-zA-Z0-9]/g, "");
      }

      // ✅ 4. 超過最大長度則裁切
      if (raw.length > rule.maxLength!) {
        raw = raw.slice(0, rule.maxLength);
      }

      // ✅ 5. 若有變更再更新輸入框
      if (raw !== el.value) {
        el.value = raw;
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }

      // ✅ 6. giftAmount 僅允許數字、去除前導0（如 0100 → 100）
      if (ruleKey === "giftAmount") {
        let value = el.value;

        value = value.replace(/\D/g, "");

        if (value === "0") {
          value = "";
        } else {
          value = value.replace(/^0+/, "");
        }

        if (value.length > rule.maxLength!) {
          value = value.slice(0, rule.maxLength);
        }

        if (value !== el.value) {
          el.value = value;
          el.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }
    });
  }
};
