// FooterQuickLink 컴포넌트에 전달할 값의 종류와 형태를 정한다.
export type FooterQuickLinkProps = {
  // 일반 링크로 보여줄지, 버튼처럼 보여줄지 정한다.
  kind: "link" | "toggle";
  // 화면에 표시할 글자를 받는다.
  label: string;
};

// 링크와 버튼에 공통으로 적용할 모양을 정한다.
const linkClass =
  "flex h-14 w-full items-center justify-center gap-[7.5%] px-[7.5%] text-footer leading-[1.4]";

// 전달받은 종류에 따라 빠른 링크를 그린다.
function FooterQuickLink({ kind, label }: FooterQuickLinkProps) {
  return (
    // 빠른 링크 하나를 목록의 한 칸으로 표시한다.
    <li
      className="w-1/4 border-l border-footer-line last:border-r
  text-footer leading-[1.4]"
    >
      {/* kind가 link이면, 연필 아이콘이 있는 일반 링크를 보여준다. */}
      {kind === "link" ? (
        <a href="#" className={linkClass}>
          {label}
          <img
            src="/assets/icons/pencil20.svg"
            alt="연필 아이콘"
            className="size-5"
          />
        </a>
      ) : (
        /* link가 아니면, 더하기 아이콘이 있는 버튼을 보여준다. */
        <button type="button" className={`${linkClass} cursor-pointer`}>
          {label}
          <img
            src="/assets/icons/guide_plus24.svg"
            alt="더하기 아이콘"
            className="size-5"
          />
        </button>
      )}
    </li>
  );
}

// 다른 파일에서 FooterQuickLink 컴포넌트를 사용할 수 있도록 내보낸다.
export default FooterQuickLink;
