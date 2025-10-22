import { useModalStore } from "@/store/modal.store";
import { useDialogStore } from "@/store/dialog.store";
import { purchaseStoreProduct } from "@/apis/store.api";
import { StoreBuyModel } from "@/models/store.model";

export const useStoreWorkflow = () => {
  const modalStore = useModalStore();
  const dialogStore = useDialogStore();
  // 購買商品判斷是否需要mail
  const onBuyProductProcess = (params: StoreBuyModel) => {
    console.log("選擇的支付方式與通道", params);
    switch (params.paymentName) {
      case "第三方支付":
        onBuy(params);
        break;
      // 需要輸入mail的，帶過去彈窗將mail帶上後使用onBuy帶入參數即可
      case "信用卡":
      case "手機/市話/ADSL電信代收":
      case "Web ATM 網路轉帳":
        modalStore.openModal("system/MailWindowModal", params);
        break;
      default:
        modalStore.openModal("system/MailWindowModal", params);
        break;
    }
  };

  // 購買商品正式戳API
  const onBuy = async (params: StoreBuyModel) => {
    const res = await purchaseStoreProduct({
      itemID: params.itemID, // 商品ID
      returnURL: `${window.location.origin}/_deposit/order`, // 付款成功後的返回網址
      virtualCurrency: params.virtualCurrency, // 付款方式
      email: params?.email ?? "" // 需要發票時的 email
    });
    if (res.errorCode === 0) {
      switch (params.paymentName) {
        case "第三方支付":
          window.location.href = res.data.validateURL;
          break;
        default:
          dialogStore.show({
            title: "提示",
            message: ["購買成功"]
          });
          break;
      }
    } else {
      dialogStore.show({
        title: "提示",
        message: [res.errorMessage || "購買失敗"]
      });
    }
  };

  return {
    onBuyProductProcess,
    onBuy
  };
};
