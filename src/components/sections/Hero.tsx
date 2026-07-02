import chevronRight from "@/assets/icons/chevron-right.svg";
import playButton from "@/assets/icons/play-button.svg";
import handsetFront from "@/assets/images/handset-front.svg";
import handsetAngled from "@/assets/images/handset-angled.svg";
import concentricRings from "@/assets/backgrounds/concentric-rings.svg";
import sparkle from "@/assets/icons/sparkle.svg";
import trophy from "@/assets/icons/trophy.svg";
import GradientBlur from "@/components/ui/GradientBlur";

export default function Hero() {
  return (
    <>
      <section className="grid grid-cols-1 lg:grid-cols-2 mt-4 max-lg:mb-4 lg:gap-y-0">
        <GradientBlur showYellow>
          <div className="pt-14 lg:pt-[100px]">
            <h1 className="text-[36px] leading-[36px] sm:text-[48px] sm:leading-[48px] lg:text-[64px] lg:leading-[64px] capitalize font-bold">
              make the best financial decisions{" "}
            </h1>
            <p className="text-base sm:text-lg my-4 sm:my-6 opacity-50 capitalize">
              Cum et convallis risus placerat aliquam, nunc. Scelerisque aliquet
              faucibus tincidunt eu adipiscing sociis arcu lorem porttitor.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-x-10 font-medium text-base sm:text-lg">
              <button className="bg-black text-white rounded px-6 h-[50px] sm:h-[60px] flex items-center gap-x-2 hover:bg-[#ff5555] cursor-pointer hover:scale-[102%] transition-transform w-full sm:w-auto justify-center">
                Get Started
                <img src={chevronRight} alt="arrow" width={24} height={24} />
              </button>
              <button className="flex items-center gap-x-[14px] cursor-pointer hover:scale-[102%] transition-transform">
                <img src={playButton} alt="video" width={39} height={39} />
                Watch Video
              </button>
            </div>
          </div>
        </GradientBlur>
        <GradientBlur
          redClassName="w-[400px] h-[214px] -bottom-28 -right-8 left-auto top-auto"
          noiseSize={400}
          className="lg:min-h-0"
        >
          <img
            src={concentricRings}
            alt="rings"
            width={725}
            height={725}
            className="z-0 absolute top-6 -right-20 max-lg:hidden"
          />
          <img
            src={handsetFront}
            alt="phone"
            className="z-10 relative lg:absolute top-0 lg:left-0 max-lg:mx-auto max-lg:block w-[200px] sm:w-[260px] md:w-[340px] lg:w-[505px]"
          />
          <img
            src={handsetAngled}
            alt="phone"
            className="absolute top-[60px] lg:top-[80px] left-16 lg:left-24 z-10 max-lg:hidden w-[505px]"
          />
          <img
            src={handsetFront}
            alt="phone"
            className="absolute translate-y-36 -right-40 z-0 max-lg:hidden w-[505px]"
          />
        </GradientBlur>
      </section>
      <div className="relative mt-5 w-1/2 max-lg:hidden">
        <img src={trophy} alt="trophy" width={569} height={569} />
        <img
          src={sparkle}
          alt="sparkle"
          width={48}
          height={48}
          className="z-0 absolute top-11 left-28"
        />
        <img
          src={sparkle}
          alt="sparkle"
          width={48}
          height={48}
          className="z-0 absolute top-11 -right-52"
        />
      </div>
    </>
  );
}
