<<<<<<< HEAD
export type FooterLogoLinkProps = {
  image: string;
  alt: string;
};

function FooterLogoLink({ image, alt }: FooterLogoLinkProps) {
  return (
    <li>
      <a href="#" className="block h-6.5">
        <img src={image} alt={alt} className="h-full w-auto" />
      </a>
    </li>
  );
=======
function FooterLogoLink() {
  return null;
>>>>>>> 43b1759641ba72fff8e86afc5492b443d571ebe2
}

export default FooterLogoLink;
