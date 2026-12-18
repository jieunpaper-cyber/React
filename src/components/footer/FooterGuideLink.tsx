<<<<<<< HEAD
export type FooterGuideLinkProps = {
  label: string;
};

function FooterGuideLink({ label }: FooterGuideLinkProps) {
  return (
    <li>
      <a
        href="#"
        className="
   flex w-fit items-center gap-1 leading-6 font-extrabold
   text-footer-link"
      >
        {label}
        <img
          src="/assets/icons/guide_chevron_dw24.svg"
          alt="다운 아이콘"
          className="size-5 -rotate-90"
        />
      </a>
    </li>
  );
=======
function FooterGuideLink() {
  return null;
>>>>>>> 43b1759641ba72fff8e86afc5492b443d571ebe2
}

export default FooterGuideLink;
