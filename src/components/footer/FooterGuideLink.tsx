// FooterGuideLink 컴포넌트에 전달할 속성의 타입을 정의한다.
export type FooterGuideLinkProps = {
  // 링크에 표시할 문구를 받는다.
  label: string;
};

// 전달받은 문구를 사용해 푸터 가이드 링크를 만든다.
function FooterGuideLink({ label }: FooterGuideLinkProps) {
  return (
    // 링크 항목을 목록의 한 요소로 표시한다.
    <li>
      <a
        href="#"
        className="
   flex w-fit items-center gap-1 leading-6 font-extrabold
   text-footer-link"
      >
        {/* 전달받은 문구를 링크에 표시한다. */}
        {label}
        {/* 링크 옆에 아래 방향 아이콘을 표시하고 회전시킨다. */}
        <img
          src="/assets/icons/guide_chevron_dw24.svg"
          alt="다운 아이콘"
          className="size-5 -rotate-90"
        />
      </a>
    </li>
  );
}

// 다른 파일에서 FooterGuideLink 컴포넌트를 사용할 수 있도록 내보낸다.
export default FooterGuideLink;
