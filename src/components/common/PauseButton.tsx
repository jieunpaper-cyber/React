type PauseButtonProps = {
  size: "sm" | "md" | "lg";
  isPlaying: boolean;
  label: string;
  onClick: () => void;
  className?: string;
};

// 크기 sm: 12px, md: 20px, lg: 28px
const sizeClass = {
  sm: "size-3",
  md: "size-5",
  lg: "size-7",
};

function PauseButton({
  size,
  isPlaying,
  label,
  onClick,
  className = "",
}: PauseButtonProps) {
  return (
    <button
      type="button"
      aria-label={`${label} ${isPlaying ? "정지" : "재생"}`}
      onClick={onClick}
      className={`${className} ${sizeClass[size]} cursor-pointer text-on-primary`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-full fill-current"
      >
        <path /> {/* 이 부분에 복사 붙여넣기 하기 */}
      </svg>
    </button>
  );
}
export default PauseButton;
