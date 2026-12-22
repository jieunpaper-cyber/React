import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { heroSlides } from "../../data/heroSlides";
import HeroSlide from "./HeroSlide";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import HeroArrowButton from "./HeroArrowButton";

function Hero() {
  return (
    <section>
      <Swiper
        //   이 Swiper에서 사용할 기능들을 등록함.
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView="auto" // 한 번에 보이는 슬라이드 개수를 지정함.
        centeredSlides={true} // 현재 활성화된 슬라이드를 가운데에 배치함.
        spaceBetween={16} //슬라이드 사이의 간격 설정.
        loop={true} // 마지막 슬라이드 다음에 첫 슬라이드가 이어지도록 반복함.
        autoplay={{ delay: 3000, disableOnInteraction: true }} // 3초마다 자동으로 다음 슬라이드로 넘어가도록 함. + 사용자가 슬라이드와 상호작용하면 자동 재생을 멈춤.
        navigation={{ prevEl: ".hero-prev", nextEl: ".hero-next" }}
        pagination={{
          el: ".hero-pagination",
          type: "fraction",
          renderFraction: (currentClass, totalClass) =>
            `<span class="${currentClass} text-on-primary"></span> / <span class="$></span?`,
        }}
      >
        {heroSlides.map((slide) => (
          <SwiperSlide
            // React가 각 슬라이드를 구별할 수 있도록 고유한 id를 전달함.
            key={slide.id}
            className="h-156.5! w-235! overflow-hidden rounded-lg"
          >
            {/* 현재 슬라이드의 데이터와 활성 상태를 HeroSlide에 전달함. */}
            {({ isActive }) => <HeroSlide slide={slide} isActive={isActive} />}
          </SwiperSlide>
        ))}

        {/* 이전 다음 버튼 */}
        <div className="absolute top-70.75 left-1/2 z-5 h-15 w-content -translate-x-1/2">
          <HeroArrowButton direction="prev" />
          <HeroArrowButton direction="next" />
        </div>

        {/* 숫자 페이지네이션, 정지/재생 버튼 */}
        <div className="absolute bottom-0 left-1/2 z-5 h-4 w-235 -translate-x-1/2">
          <div className="hero-pagination absolute right-21 bottom-12 flex h-4 items-center"></div>
        </div>
      </Swiper>{" "}
      b
    </section>
  );
}

export default Hero;
