export const useModalStore = defineStore("modal", () => {
  // 用來記錄目前開啟的 Modal 名稱，例如 'login'、'adultCertification'
  const activeModal = ref<string | null>(null);
  const modalData = ref<any>(null); // ✅ 傳入的資料
  // 開啟指定 Modal
  const openModal = (modalName: string, data?: any) => {
    activeModal.value = modalName;
    modalData.value = data || null;
    console.log(modalName, "modalName");
    console.log(modalData.value, "傳入資料");
  };

  // 關閉目前 Modal
  const closeModal = () => {
    activeModal.value = null;
    modalData.value = null; // ✅ 關閉時清除資料
  };

  // 當使用者確認成年
  const confirmAdult = () => {
    localStorage.setItem("noAgePopup", "true");
    closeModal();
  };

  return {
    activeModal,
    openModal,
    modalData,
    closeModal,
    confirmAdult
  };
});
