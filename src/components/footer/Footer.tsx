<<<<<<< HEAD
import { guideLinks, snsLinks } from "../../data/footer";
import FooterGuideLink from "./FooterGuideLink";
import FooterLogoLink from "./FooterLogoLink";
import FooterQuickLink from "./FooterQuickLink";
import SnsLink from "./SnsLink";
import TermsLink from "./TermsLink";

function Footer() {
  return (
    <div>
      <FooterQuickLink kind="link" label="빠른링크" />
      <FooterGuideLink label="가이드 링크" />
      <ul>
        {snsLinks.map((sns) => (
          <SnsLink key={sns.name} name={sns.name} icon={sns.icon} />
        ))}
      </ul>
      <TermsLink label="개인정보처리방침" emphasis />
      <FooterLogoLink
        image="/assets/images/foot_logo_tourapi.png"
        alt="TourAPI 4.0"
      />
    </div>
  );
=======
function Footer() {
  return null;
>>>>>>> 43b1759641ba72fff8e86afc5492b443d571ebe2
}
export default Footer;
