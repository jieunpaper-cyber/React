// TermsLink 컴포넌트에 전달할 값의 형태를 정한다.
export type TermsLinkProps = {
  // 링크에 표시할 글자를 받는다.
  label: string;
  // 링크를 강조해서 보여줄지 정한다.
  emphasis: boolean;
};

// 전달받은 글자와 강조 여부로 약관 링크 하나를 만든다.
function TermsLink({ label, emphasis }: TermsLinkProps) {
  return (
    // 약관 링크를 목록의 한 항목으로 표시한다.
    <li>
      <a
        href="#"
        className={`block px-0.5 ${
          // emphasis가 true이면 글자를 강조하고, false이면 기본 링크 색을 적용한다.
          emphasis ? `font-semibold text-footer-emphasis` : `text-footer-link`
        }`}
      >
        {/* 전달받은 글자를 링크에 표시한다. */}
        {label}
      </a>
    </li>
  );
}

// 다른 파일에서 TermsLink 컴포넌트를 사용할 수 있도록 내보낸다.
export default TermsLink;
