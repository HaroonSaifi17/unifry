import concentricRings from "@/assets/backgrounds/concentric-rings.svg";
import ratingStars from "@/assets/icons/rating-stars.svg";
import quotation from "@/assets/icons/quotation.svg";
import portrait1 from "@/assets/images/portrait-1.webp";
import portrait2 from "@/assets/images/portrait-2.webp";
import portrait3 from "@/assets/images/portrait-3.webp";
import portrait4 from "@/assets/images/portrait-4.webp";
import portrait5 from "@/assets/images/portrait-5.webp";
import GradientBlur from "@/components/ui/GradientBlur";

const reviewers = [
  {
    src: portrait2,
    className:
      "w-28 h-28 rounded-full border-2 flex items-center justify-center absolute top-[30%] right-0 -translate-x-1/2 -translate-y-1/2",
  },
  {
    src: portrait3,
    className:
      "w-28 h-28 rounded-full border-2 flex items-center justify-center absolute bottom-[10%] left-40 -translate-x-1/2 -translate-y-1/2",
  },
  {
    src: portrait4,
    className:
      "w-22 h-22 rounded-full border-2 flex items-center justify-center absolute top-[26%] left-40 -translate-x-1/2 -translate-y-1/2",
  },
  {
    src: portrait5,
    className:
      "w-22 h-22 rounded-full border-2 flex items-center justify-center absolute bottom-[12%] right-2 -translate-x-1/2 -translate-y-1/2",
  },
];

export default function Testimonial() {
  return (
    <div className="flex flex-col items-center justify-center max-lg:mb-16">
      <span className="text-[#ff5555] text-lg tracking-[2px] uppercase">
        testimonial
      </span>
      <h1 className="text-[32px] leading-[32px] sm:text-[40px] sm:leading-[40px] lg:text-[48px] lg:leading-12 w-full md:w-1/2 font-bold mb-6 lg:mb-10 capitalize text-center">
        what our users say about us?
      </h1>
      <div className="flex flex-col lg:flex-row items-center justify-center lg:space-x-10 w-full">
        <GradientBlur
          showYellow
          className="w-full flex-shrink-[0.55] relative"
          redClassName="left-[120px] bottom-[240px] top-auto w-[300px]"
          yellowClassName="left-[90px] bottom-[180px] top-auto w-[300px]"
        >
          <div className="relative w-full h-[260px] sm:h-[360px] md:h-[450px] lg:w-[640px] lg:h-[640px] flex justify-center lg:block mx-auto">
            <img
              src={concentricRings}
              alt="rings"
              width={725}
              height={725}
              className="max-lg:hidden"
            />
            <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-50 lg:h-50 rounded-full border-2 flex items-center justify-center absolute top-1/2 left-[55%] -translate-x-1/2 -translate-y-1/2">
              <img
                src={portrait1}
                alt="user"
                className="rounded-full object-cover w-full h-full overflow-hidden"
              />
              <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-[#ff5555] flex items-center justify-center absolute bottom-2 sm:bottom-8 lg:bottom-15 -right-2 sm:-right-6 lg:-right-10">
                <img
                  src={quotation}
                  alt="quotes"
                  width={34}
                  height={34}
                  className="w-5 h-5 sm:w-7 sm:h-7 lg:w-[34px] lg:h-[34px]"
                />
              </div>
            </div>
            {reviewers.map((reviewer, index) => (
              <div
                key={index}
                className={`${reviewer.className} max-md:hidden`}
              >
                <img
                  src={reviewer.src}
                  alt="user"
                  className="rounded-full object-cover w-full h-full overflow-hidden"
                />
              </div>
            ))}
          </div>
        </GradientBlur>
        <div className="mt-6 lg:mt-0">
          <div className="space-y-4 lg:space-y-6 text-center lg:text-left">
            <h2 className="text-2xl lg:text-[28px] font-semibold leading-7 capitalize">
              the best financial accounting app ever!
            </h2>
            <p className="text-base lg:text-lg opacity-50">
              "Arcu at dictum sapien, mollis. Vulputate sit id accumsan,
              ultricies. In ultrices malesuada elit mauris etiam odio. Duis
              tristique lacus, et blandit viverra nisl velit. Sed mattis
              rhoncus, diam suspendisse sit nunc, gravida eu. Lectus eget eget
              ac dolor neque lorem sapien, suspendisse aliquam."
            </p>
            <img
              src={ratingStars}
              alt="rating"
              width={192}
              height={100}
              className="mx-auto lg:mx-0"
            />
            <b className="text-lg capitalize">nick jonas</b>
          </div>
        </div>
      </div>
    </div>
  );
}
