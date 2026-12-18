<<<<<<< HEAD
export type FooterQuickLinkProps = {
  kind: "link" | "toggle";
  label: string;
};

const linkClass =
  "flex h-14 w-full items-center justify-center gap-[7.5%] px-[7.5%] text-footer leading-[1.4]";

function FooterQuickLink({ kind, label }: FooterQuickLinkProps) {
  return (
    <li
      className="w-1/4 border-l border-footer-line last:border-r
  text-footer leading-[1.4]"
    >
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
        <a href="#">
          <button type="button" className={`${linkClass} cursor-pointer`}>
            {label}
            <img
              src="/assets/icons/guide_plus24.svg"
              alt="더하기 아이콘"
              className="size-5"
            />
          </button>
        </a>
      )}
    </li>
  );
=======
function FooterQuickLink() {
  return null;
>>>>>>> 43b1759641ba72fff8e86afc5492b443d571ebe2
}

export default FooterQuickLink;
