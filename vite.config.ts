// Vite에서 Tailwind CSS를 사용할 수 있게 해주는 플러그인을 가져온다.
import tailwindcss from "@tailwindcss/vite";
// Vite에서 React 코드를 처리하는 플러그인을 가져온다.
import react from "@vitejs/plugin-react";
// Vite 설정을 작성할 때 사용하는 함수를 가져온다.
import { defineConfig } from "vite";

// Vite 프로젝트 설정을 내보낸다.
// https://vite.dev/config/
export default defineConfig({
  // React와 Tailwind CSS 플러그인을 Vite에 등록한다.
 // tailwindcss(): Tailwind 클래스를 css로 바꿔주는 vite 플러그인
 plugins: [react(), tailwindcss()],
});
