import handsetFront from "@/assets/images/handset-front.svg";
import handsetAngled from "@/assets/images/handset-angled.svg";
import concentricRings from "@/assets/backgrounds/concentric-rings.svg";
import GradientBlur from "@/components/ui/GradientBlur";
import notification from "@/assets/icons/notification.svg";
import PaymentCard from "@/components/ui/PaymentCard";
import sparkle from "@/assets/icons/sparkle.svg";
import visaBadge from "@/assets/icons/visa-badge.svg";
import starBadge from "@/assets/icons/star-badge.svg";
import brandLogoLight from "@/assets/icons/brand-logo-light.svg";

export default function Advantages() {
  return (
    <>
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 max-lg:mb-4 lg:gap-y-0">
        <div className="space-y-6 lg:space-y-8 pt-10 lg:pt-20">
          <span className="text-[#FF5555] text-lg tracking-[2px] uppercase">
            Advantages
          </span>
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl capitalize">
            why choose Uifry?
          </h1>
          <div className="flex items-center gap-x-3 text-2xl lg:text-[28px] font-semibold capitalize">
            <div className="flex justify-center items-center bg-[#FF5555] w-10 h-10 lg:w-12 lg:h-12 rounded-full shrink-0">
              <img
                src={notification}
                alt="bell"
                width={24}
                height={24}
                className="w-5 h-5 lg:w-6 lg:h-6"
              />
            </div>
            clever notifications
          </div>
          <p>
            Arcu at dictum sapien, mollis. Vulputate sit id accumsan, ultricies.
            In ultrices malesuada elit mauris etiam odio. Duis tristique lacus,
            et blandit viverra nisl velit. Sed mattis rhoncus, diam suspendisse
            sit nunc, gravida eu. Lectus eget eget ac dolor neque lorem sapien,
            suspendisse aliquam.
          </p>
        </div>
        <GradientBlur
          showYellow
          redClassName="top-[140px] translate-y-20 left-5 w-[292px]"
          yellowClassName="top-[200px] translate-y-20 left-5 w-[300px]"
          noiseSize={400}
        >
          <div className="relative flex justify-center lg:block">
            <div className="relative w-[250px] sm:w-[340px] md:w-[420px] lg:w-[505px] mx-auto lg:mx-0">
              <img
                src={handsetAngled}
                alt="phone"
                className="rotate-15 relative z-10 w-full"
              />
              <PaymentCard />
            </div>
            <img
              src={concentricRings}
              alt="rings"
              width={725}
              height={725}
              className="z-0 absolute top-0 translate-y-0 -translate-x-20 max-lg:hidden"
            />
            <img
              src={sparkle}
              alt="sparkle"
              width={64}
              height={64}
              className="z-0 absolute top-0 -right-20 max-lg:hidden"
            />
          </div>
        </GradientBlur>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 relative max-lg:mb-4 lg:gap-y-0">
        <GradientBlur
          showYellow
          redClassName="top-[200px] translate-y-20 left-20 w-[350px] rotate-15"
          yellowClassName="top-[140px] translate-y-20 left-20 w-[350px] rotate-15"
          noiseSize={400}
        >
          <div className="relative flex justify-center lg:block">
            <div className="relative w-[250px] sm:w-[340px] md:w-[420px] lg:w-[505px] mx-auto lg:mx-0">
              <img
                src={handsetFront}
                alt="phone"
                className="rotate-15 relative z-10 w-full"
              />
              <div className="flex justify-between flex-col w-[200px] lg:w-[260px] p-3 lg:p-4 rounded-2xl bg-black absolute top-[40%] lg:top-[36%] left-[65%] -translate-x-1/2 -translate-y-1/2 z-10 text-white shadow-lg">
                <div className="flex items-center justify-between w-full">
                  <img
                    src={brandLogoLight}
                    alt="uifry"
                    width={50}
                    height={50}
                    className="w-8 lg:w-[50px]"
                  />
                  <img
                    src={visaBadge}
                    alt="visa"
                    width={44}
                    height={44}
                    className="w-7 lg:w-[44px]"
                  />
                </div>
                <div>
                  <span className="text-[10px] lg:text-xs tracking-[1px]">
                    0000 8888 2222 3333
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-[4px]">VALID THRU</span>
                    <span className="text-[10px]">07/24</span>
                  </div>
                </div>
              </div>
            </div>
            <img
              src={concentricRings}
              alt="rings"
              width={725}
              height={725}
              className="z-0 absolute top-0 translate-y-0 -translate-x-20 max-lg:hidden"
            />
            <img
              src={sparkle}
              alt="sparkle"
              width={48}
              height={48}
              className="z-0 absolute top-0 right-0 -rotate-45 max-lg:hidden"
            />
          </div>
        </GradientBlur>
        <div className="space-y-6 lg:space-y-8 pt-10 lg:pt-40">
          <div className="flex items-center gap-x-3 text-2xl lg:text-[28px] font-semibold capitalize">
            <div className="flex justify-center items-center bg-[#FF5555] w-10 h-10 lg:w-12 lg:h-12 rounded-full shrink-0">
              <img
                src={starBadge}
                alt="star"
                width={24}
                height={24}
                className="w-5 h-5 lg:w-6 lg:h-6 brightness-0 invert-100"
              />
            </div>
            fully customizable
          </div>
          <p>
            Arcu at dictum sapien, mollis. Vulputate sit id accumsan, ultricies.
            In ultrices malesuada elit mauris etiam odio. Duis tristique lacus,
            et blandit viverra nisl velit. Sed mattis rhoncus, diam suspendisse
            sit nunc, gravida eu. Lectus eget eget ac dolor neque lorem sapien,
            suspendisse aliquam.
          </p>
        </div>
      </section>
    </>
  );
}
