<<<<<<< HEAD
export type TermsLinkProps = {
  label: string;
  emphasis: boolean;
};

function TermsLink({ label, emphasis }: TermsLinkProps) {
  return (
    <li>
      <a
        href="#"
        className={`block px-0.5 ${
          emphasis ? `font-semibold text-footer-emphasis` : `text-footer-link`
        }`}
      >
        {label}
      </a>
    </li>
  );
=======
function TermsLink() {
  return null;
>>>>>>> 43b1759641ba72fff8e86afc5492b443d571ebe2
}

export default TermsLink;
