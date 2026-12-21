
// React가 브라우저 화면에 앱을 표시할 수 있도록 createRoot 함수를 가져온다. 
import { createRoot } from "react-dom/client";
// 같은 src 폴더에 있는 App.tsx를 가져온다.
// App은 페이지의 큰 구조를 조립하는 컴포넌트다.
import App from "./App.tsx";
// 전체 페이지에 적용할 기본 스타일과 디자인 기준을 불러온다.
// CSS 파일은 화면에 보이는 컴포넌트가 아니므로 변수에 담지 않아도 된다.
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
// 1. HTML에서 id가 "root"인 빈 자리를 찾는다.
//  2. 그자리를 React가 관리할 화면으로 만든다.
// 3. 그 안에 App 컴포넌트를 표시한다.
// 느낌표(!)는 "root 요소가 반드시 있다"고 TypeScript에 알려준다.
