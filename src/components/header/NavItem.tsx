// NavItem에 전달할 값의 종류와 형태를 정한다.
type NavItemProps = {
  kind: "menu" | "menu-ai" | "link";
  // 메뉴 종류는 이 세 값 중 하나만 올 수 있다.
  label: string;
  // 메뉴에 표시할 글자를 문자열로 받는다.
};

// 세 메뉴 모양이 함께 쓰는 스타일: 글자, 간격
const itemClass =
// 메뉴 항목들이 함께 사용할 스타일을 변수에 담는다.
  "flex h-full items-center gap-2.5 px-2.5 text-title-md leading-none font-semibold tracking-[-0.01em]";

function NavItem({ kind, label }: NavItemProps) {
  // kind와 label을 받아 메뉴 하나를 만드는 컴포넌트다.
  if (kind === "link") {
    // kind가 link면, 일반 링크를 표시한다.
    return (
      <li>
        <a href="#" className={itemClass}>
          {/* 링크를 만들고, 공통 메뉴 스타일을 적용한다. */}
          {label}
          {/* 전달 받은 메뉴 이름을 표시한다. */}
        </a>
      </li>
    );
  }

  // 링크가 아니면 아래의 버튼 메뉴 형태를 반환한다.
  return (
    <li>
      <button
        type="button"
        aria-expanded="false"
        className={`${itemClass} cursor-pointer`}
      >
        {label}
        {kind === "menu-ai" && (
          <img
            src="/assets/icons/text_ai15.svg"
            alt="AI"
            className="-ml-1.5 h-4 w-3.75"
          />
        )}
        <img
          src="/assets/icons/guide_chevron_dw24.svg"
          alt=""
          className="size-5"
        />
      </button>
    </li>
  );
}

export default NavItem;
// Header.tsx에서 NavItem을 가져다 쓸 수 있도록 내보낸다.