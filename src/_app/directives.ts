const files = import.meta.glob("../directives/*.ts", { eager: true });
const directives = {
  install: (app) => {
    for (const path in files) {
      const paths = path.split("/");

      const fileName = paths[paths.length - 1]
        .split(".")[0]
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .toLowerCase();
      app.directive(fileName, (files[path] as any).default);
      // console.log(fileName, 'filename');
      const directive = (files[path] as any).default;

      if (directive) {
        // console.log(`✅ 已註冊全域指令：v-${fileName}`, directive); // 👉 放這裡
        app.directive(fileName, directive);
      } else {
        console.warn(`❌ 無法載入指令：${fileName}`); // 錯誤 fallback 提示
      }
    }
  }
};

export default directives;
