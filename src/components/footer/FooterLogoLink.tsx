// FooterLogoLink 컴포넌트에 전달할 속성의 타입을 정의한다.
export type FooterLogoLinkProps = {
  // 표시할 로고 이미지의 경로를 받는다.
  image: string;
  // 이미지가 표시되지 않을 때 대신 보여줄 설명을 받는다.
  alt: string;
};

// 전달받은 이미지 정보로 푸터 로고 링크를 만든다.
function FooterLogoLink({ image, alt }: FooterLogoLinkProps) {
  return (
    // 로고 링크를 목록의 한 항목으로 표시한다. (=로고를 목록의 한 칸으로 만든다.)
    <li>
      {/* 로고 이미지를 클릭할 수 있는 링크로 감싼다. */}
      <a href="#" className="block h-6.5">
        {/* 전달받은 경로와 대체 텍스트로 로고를 표시한다. */}
        <img src={image} alt={alt} className="h-full w-auto" />
      </a>
    </li>
  );
}

// 다른 파일에서 FooterLogoLink 컴포넌트를 사용할 수 있도록 내보낸다.
export default FooterLogoLink;
