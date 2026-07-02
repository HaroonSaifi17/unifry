import appleLogo from "@/assets/icons/apple-logo.svg";
import concentricRings from "@/assets/backgrounds/concentric-rings.svg";
import sparkle from "@/assets/icons/sparkle.svg";
import handsetsPair from "@/assets/images/handsets-pair.svg";
import GradientBlur from "@/components/ui/GradientBlur";

export default function Banner() {
  return (
    <div className="relative mt-20 lg:mt-50 mb-12 lg:mb-20">
      <img
        src={sparkle}
        alt="sparkle"
        width={48}
        height={48}
        className="absolute top-[123px] -left-[80px] rotate-45 max-lg:hidden"
      />
      <GradientBlur
        showYellow
        redClassName="-left-[80px] -translate-y-[160px]"
        yellowClassName="-left-[80px] -translate-y-[160px]"
      />
      <div className="h-auto min-h-[400px] lg:h-[508px] bg-black text-white flex flex-col lg:flex-row justify-center lg:justify-between items-center space-y-6 lg:space-y-4 px-6 lg:pl-[77px] py-10 lg:py-0 capitalize relative overflow-hidden rounded-lg">
        <div className="flex flex-col items-center lg:items-start space-y-4 z-10">
          <h1 className="text-[32px] leading-[32px] sm:text-[40px] sm:leading-[40px] lg:text-[48px] lg:leading-12 font-bold w-full text-center lg:text-left">
            ready to get started?
          </h1>
          <p className="text-base lg:text-lg text-center lg:text-left">
            Risus habitant leo egestas mauris diam eget morbi tempus vulputate.
          </p>
          <button className="bg-white text-black rounded flex items-center gap-x-3 text-lg font-medium h-[50px] lg:h-[60px] px-[22px] relative z-10 cursor-pointer hover:scale-[102%] transition-transform">
            Download App
            <img src={appleLogo} alt="apple" width={25} height={25} />
          </button>
        </div>
        <GradientBlur
          showYellow
          redClassName=" left-auto -right-14 -top-10 w-[280px] opacity-80"
          yellowClassName=" left-auto -right-14 -top-36 w-[280px] opacity-80"
        />
        <img
          src={concentricRings}
          alt="rings"
          width={725}
          height={725}
          className="z-0 absolute bottom-0 -translate-x-[69%] translate-y-[58.5%] brightness-0 invert-100 max-lg:hidden"
        />
        <img
          src={concentricRings}
          alt="rings"
          width={725}
          height={725}
          className="z-0 absolute top-0 translate-x-[89%] rotate-15 -translate-y-[40%] brightness-0 invert-100 overflow-hidden max-lg:hidden"
        />
        <img
          src={handsetsPair}
          alt="phones"
          className="z-0 relative lg:absolute right-auto lg:right-[21%] translate-x-0 lg:translate-x-1/2 lg:-translate-y-1/2 lg:top-1/2 w-[280px] sm:w-[320px] md:w-[380px] lg:w-[459.91px] h-auto max-lg:mx-auto max-lg:block mt-6 lg:mt-0"
        />
        <img
          src={sparkle}
          alt="sparkle"
          width={48}
          height={48}
          className="absolute bottom-24 left-2/5 -translate-x-1/2 -translate-y-1/2 brightness-0 invert-100 rotate-45 max-lg:hidden"
        />
        <img
          src={sparkle}
          alt="sparkle"
          width={64}
          height={64}
          className="absolute top-16 right-2/5 translate-x-1/2 -translate-y-1/2 brightness-0 invert-100 max-lg:hidden"
        />
      </div>
    </div>
  );
}
