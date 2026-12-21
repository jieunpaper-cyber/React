// 언어 선택 버튼을 만드는 React 컴포넌트다.
function LanguageSelect() {
  // 화면에 표시할 JSX를 반환한다.
  return (
    <button
      type="button"
      aria-expanded="false"
      className="
    flex h-full cursor-pointer items-center"
    >
      <span
        className="
      flex size-9.5 items-center justify-center"
      >
        <img
          src="/assets/icons/lanquage20.svg"
          alt="언어선택 아이콘"
          className="size-6"
        />
      </span>
      <span
        className="
      mr-1 text-[15px] leading-[1.4] tracking-[-0.01em]"
      >
        한국어
      </span>
      <img
        src="/assets/icons/guide_chevron_dw24.svg"
        alt="다운 아이콘"
        className="size-4"
      />
    </button>
  );
}

export default LanguageSelect;
// Header.tsx에서 가져다 쓸 수 있도록 내보낸다.