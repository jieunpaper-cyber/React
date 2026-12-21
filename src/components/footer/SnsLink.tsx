// SnsLink 컴포넌트에 전달할 값의 형태를 정한다.
export type SnsLinkProps = {
  // SNS 이름을 받는다.
  name: string;
  // SNS 아이콘 이미지의 경로를 받는다.
  icon: string;
};

// 전달받은 이름과 아이콘으로 SNS 링크 하나를 만든다.
function SnsLink({ name, icon }: SnsLinkProps) {
  return (
    // SNS 링크를 목록의 한 항목으로 표시한다.
    <li>
      <a
        href="#"
        // 화면 읽기 프로그램에 링크의 이름과 새창으로 열린다는 정보를 전달한다.
        aria-label={`대한민국 구석구석 ${name} 새창 열림`}
        // 링크를 새 브라우저 탭이나 창에서 연다.
        target="_blank"
        className="flex size-10.5 items-center justify-center rounded-full
    border border-footer-line bg-surface"
      >
        {/* 전달받은 아이콘을 표시하고, 이미지 설명으로 SNS 이름을 사용한다. */}
        <img src={icon} alt={name} className="size-6" />
      </a>
    </li>
  );
}

// 다른 파일에서 SnsLink 컴포넌트를 사용할 수 있도록 내보낸다.
export default SnsLink;
