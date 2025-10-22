export interface ValidationRule {
  name: string;
  rule: RegExp;
  description: string;
  emptyDescription?: string;
  minLength?: number;
  maxLength?: number;
}

export const validationRules: Record<string, ValidationRule> = {
  account: {
    name: "帳號",
    rule: /^[a-zA-Z][a-zA-Z0-9]{4,19}$/,
    minLength: 5,
    maxLength: 20,
    description: "5~20個英數字(不可全數)，不可輸入符號與空格",
    emptyDescription: "請輸入帳號"
  },
  password: {
    name: "密碼",
    rule: /^(?=\S+$)[a-zA-Z0-9!@#$%^&*()\-_+={}[\]|:;"'<>,.?/]{7,20}$/,
    minLength: 7,
    maxLength: 20,
    description: "7~20個英數字或符號，不可輸入空格與中文"
  },
  phone: {
    name: "手機號碼",
    rule: /^09\d{8}$/,
    minLength: 10,
    maxLength: 10,
    description: "手機號碼輸入格式有誤",
    emptyDescription: "請輸入手機號碼"
  },
  countryCode: {
    name: "國碼",
    rule: /^\+\d{1,4}$/,
    maxLength: 14,
    description: "僅接受 + 開頭國碼（如 +886）"
  },
  verifyCode: {
    name: "驗證碼",
    rule: /^\d{6}$/,
    minLength: 6,
    maxLength: 6,
    description: "驗證碼輸入格式有誤",
    emptyDescription: "請輸入驗證碼"
  },
  // ✅ 個資使用的暱稱（僅中英數）
  nickname: {
    name: "暱稱",
    rule: /^[\u4e00-\u9fa5a-zA-Z0-9]{1,10}$/,
    minLength: 1,
    maxLength: 10,
    description: "只能輸入中英文或數字，限 1~10 字，不能包含空格與符號"
  },
  // ✅ 個資使用的暱稱（僅中英數）
  giveName: {
    name: "贈禮暱稱",
    rule: /^[\u4e00-\u9fa5a-zA-Z0-9]{1,10}$/,
    minLength: 1,
    maxLength: 10,
    description: "輸入格式有誤，請輸入中英數字"
  },
  // ✅ 搜尋使用的關鍵字（任意文字）
  searchKeyword: {
    name: "搜尋關鍵字",
    rule: /^.{1,10}$/,
    minLength: 1,
    maxLength: 10,
    description: "可輸入任意文字，包含空格與符號，限 1~10 字"
  },
  email: {
    name: "電子信箱",
    rule: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]{2,}\.[a-zA-Z]{2,}$/,
    minLength: 5,
    maxLength: 50,
    description: "電子信箱輸入格式有誤",
    emptyDescription: "請輸入電子信箱"
  },
  giftAmount: {
    name: "giftAmount",
    rule: /^[1-9][0-9]*$/, // 只能輸入正整數且不能以 0 開頭
    description: "",
    maxLength: 9
  }
};
