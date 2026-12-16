import IconButton from "./components/IconButton";
import NavItem from "./components/NavItem";

function App() {
  return (
    <main className="p-8">
      <h1 className="text-headline-md text-primary">대한민국 구석구석 클론</h1>

      <ul className="flex h-full gap-8">
        <NavItem kind="menu" label="여행" />
        <NavItem kind="menu-ai" label="추천" />
        <NavItem kind="link" label="테마" />
        <NavItem kind="link" label="지역" />
        <NavItem kind="link" label="디지털관광주민증" />
      </ul>

      {/* 유틸 메뉴 모음 */}
      <div className="flex h-9.5 items-center gap-3">
        <button
          type="button"
          aria-label="검색"
          className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-primary"
        >
          <img
            src="/assets/icons/guide_search24.svg"
            alt=""
            className="size-4.5 brightness-0 invert"
          />
        </button>
        <IconButton
          kind="link"
          label="이용 가이드"
          icon="/assets/icons/menu_info20.svg"
        />
        <IconButton
          kind="button"
          label="로그인"
          icon="/assets/icons/login24.svg"
        />
        <IconButton
          kind="link"
          label="여행지도"
          icon="/assets/icons/travelmap24.svg"
        />
      </div>
    </main>
  );
}

export default App;
