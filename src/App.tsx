import "tailwindcss"; // Tailwind CSS를 불러와서 스타일 사용

// App 컴포넌트를 정의
function App() {
  return (
    // main 영역에 전체 콘텐츠 배치 및 안쪽 여백 8 적용
    <main className="p-8">
      {/* 제목: 글자 크기 3x1, 굵게, 파란색 적용 */}
      <h1 className="text-headline-md text-primary">대한민국 구석구석 클론</h1>
      {/* 설명 문구: 위쪽 여백 2, 회색 글자 적용 */}
      <p className="mt-2 text-body-sm text-on-surface-muted">
        디자인 토큰을 @theme
      </p>
    </main>
  );
}

// App 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냄
export default App;
