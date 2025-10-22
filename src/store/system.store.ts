import { isEmpty } from "ramda";
import { useLinkAdapter } from "@/adapters/system.adapters";
import { SocialMediaLinksModel } from "@/models/system.model";
import { getLink } from "@/apis/system.api";

export const useSystemStore = defineStore("app", () => {
  const links = ref<SocialMediaLinksModel>({
    qrcode: "",
    ios: "",
    android: "",
    facebook: "",
    instagram: "",
    youtube: "",
    line: "",
    tiktok: ""
  });

  const getLinks = async () => {
    if (!isEmpty(links.value.ios)) return;
    await getLink().then((res) => {
      if (res.errorCode === 0) {
        links.value = useLinkAdapter.adapt(res.data);
      }
    });
  };

  return {
    links,
    getLinks
  };
});
