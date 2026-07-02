import handsetFront from "@/assets/images/handset-front.svg";
import concentricRings from "@/assets/backgrounds/concentric-rings.svg";
import GradientBlur from "@/components/ui/GradientBlur";
import boxCube from "@/assets/icons/box-cube.svg";
import polygon from "@/assets/icons/polygon.svg";
import starBadge from "@/assets/icons/star-badge.svg";

const features = [
  {
    icon: starBadge,
    title: "budgeting intervals",
  },
  {
    icon: polygon,
    title: "budgeting intervals",
  },
  {
    icon: boxCube,
    title: "budgeting intervals",
  },
];

export default function Features() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 mt-20 max-lg:mb-16 gap-y-8 lg:gap-y-0">
      <GradientBlur
        showYellow
        redClassName="top-[160px] left-10 w-[350px]"
        yellowClassName="top-[100px] left-10 w-[350px]"
        noiseSize={400}
      >
        <div className="relative flex justify-center lg:block">
          <img
            src={handsetFront}
            alt="phone"
            className="rotate-15 relative z-10 w-[250px] sm:w-[340px] md:w-[420px] lg:w-[505px]"
          />
          <img
            src={concentricRings}
            alt="rings"
            width={725}
            height={725}
            className="z-0 absolute top-0 -translate-y-10 -translate-x-20 max-lg:hidden"
          />
        </div>
      </GradientBlur>
      <div className="space-y-6 lg:space-y-8">
        <span className="text-[#FF5555] text-lg tracking-[2px] uppercase">
          Features
        </span>
        <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl capitalize">
          uifry premium
        </h1>
        <ul className="space-y-8">
          {features.map((feature, index) => (
            <li key={feature.title + index} className="space-y-3">
              <div className="flex items-center gap-x-2 font-bold capitalize">
                <img src={feature.icon} alt="feature" width={20} height={20} />
                {feature.title}
              </div>
              <p>
                Cum et convallis risus placerat aliquam, nunc. Scelerisque
                aliquet faucibus tincidunt eu adipiscing sociis arcu lorem
                porttitor.
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
