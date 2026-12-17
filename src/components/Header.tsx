import NavItem from "./NavItem";
import IconButton from "./IconButton";
import LanguageSelect from "./LanguageSelect";

function Header() {
  return (
    <header>
      <div>
        {/* 로고 */}
        <h1>
          <a href="/">
            <img
              src="/public/assets/images/logo_big.png"
              alt="대한민국 구석구석"
            />
          </a>
        </h1>

        {/* 메뉴: NavItem 5개 */}
        <nav>
          <ul>
            <NavItem kind="menu" label="여행" />
            <NavItem kind="menu-ai" label="추천" />
            <NavItem kind="link" label="테마" />
            <NavItem kind="link" label="지역" />
            <NavItem kind="link" label="디지털관광주민증" />
          </ul>
        </nav>

        {/* 오른쪽 유틸 기능 모음 */}
        <div>
          <IconButton
            kind="link"
            label="이용 가이드"
            icon="/assets/icons/menu_info20.svg"
          />
          <IconButton
            kind="link"
            label="로그인"
            icon="/assets/icons/login24.svg"
          />
          <IconButton
            kind="link"
            label="여행지도"
            icon="/assets/icons/travelmap24.svg"
          />
          <LanguageSelect />
        </div>
      </div>
    </header>
  );
}

export default Header;
