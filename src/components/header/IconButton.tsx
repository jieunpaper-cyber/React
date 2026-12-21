// IconBuuton에 전달할 값의 종류와 형태를 정한다.
type IconButtonProps = {
 kind: "link" | "button";
//  항목을 링크로 만들지 버튼으로 만들지 정한다.
 label: string;
//  항목의 이름을 문자열로 받는다.
 icon: string;
//  아이콘 이미지의 경로를 문자열로 받는다.
};

const boxClass = "flex size-9.5 items-center justify-center";
// 링크와 버튼에 공통으로 적용할 스타일을 변수에 담는다. 

function IconButton({ kind, label, icon }: IconButtonProps) {
 if (kind === "link") {
    // kind가 link면, 링크를 반환한다.
  return (
   <a href="#" aria-label={label} className={boxClass}>
    <img src={icon} alt="" className="size-6" />
   </a>
  );
 }

 return (
  <button
   type="button"
   aria-label={label}
   className={`${boxClass} cursor-pointer`}
  >
   <img src={icon} alt="" className="size-6" />
  </button>
 );
}

export default IconButton;
// Header.tsx에서 가져다 쓸 수 있도록 IconButton을 내보낸다.
