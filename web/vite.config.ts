import { defineConfig } from "vite";

export default defineConfig({
  server: {
    fs: {
      // act1.ts 和 act2.ts 位于项目上一级目录
      allow: [".."],
    },
  },
});
