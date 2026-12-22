import Header from "./components/header/Header";
// 헤더 컴포넌트를 가져온다.
import Footer from "./components/footer/Footer";
// 푸터 컴포넌트를 가져온다.
import Hero from "./components/hero/Hero";

function App() {
  // App이라는 React 컴포넌트를 만든다.
  return (
    // App이 화면에 보여줄 내용을 반환한다.
    <>
      {/* 여러 요소를 하나로 묶는다. 화면에 별도의 요소를 추가하지 않는 감싸개다. */}
      <Header />
      <main className="pt-header">
        <Hero />
      </main>
      <Footer />
    </>
  );
}

export default App;
// App 컴포넌트를 main.tsx에서 가져다 쓸 수 있도록 내보낸다.
