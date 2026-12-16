import tailwindcss from "@tailwindcss/vite"; //Vite에서 Tailwind CSS를 사용할 수 있도록 플러그인 불러오기
import react from "@vitejs/plugin-react"; // Vite에서 React를 사용할 수 있도록 플러그인 불러오기
import { defineConfig } from "vite"; // Vite 설정을 작성할 때 사용하는 함수 불러오기

// https://vite.dev/config/
// Vite 프로젝트의 개발 환경 설정을 내보내기
export default defineConfig({
  // tailwindcss(): Tailwind 클래스를 css로 바꿔주는 vite 플러그인
  plugins: [react(), tailwindcss()],
});
