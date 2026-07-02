import { cn } from "@/lib/utils";
import sparkle from "@/assets/icons/sparkle.svg";

const questions = [
  {
    title: "the best financial accounting app ever!",
    description:
      "\u201CArcu at dictum sapien, mollis. Vulputate sit id accumsan, ultricies. In ultrices malesuada elit mauris.",
  },
  {
    title: "the best financial accounting app ever!",
    description:
      "\u201CArcu at dictum sapien, mollis. Vulputate sit id accumsan, ultricies. In ultrices malesuada elit mauris.",
  },
  {
    title: "the best financial accounting app ever!",
    description:
      "\u201CArcu at dictum sapien, mollis. Vulputate sit id accumsan, ultricies. In ultrices malesuada elit mauris.",
  },
  {
    title: "the best financial accounting app ever!",
    description:
      "\u201CArcu at dictum sapien, mollis. Vulputate sit id accumsan, ultricies. In ultrices malesuada elit mauris.",
  },
  {
    title: "the best financial accounting app ever!",
    description:
      "\u201CArcu at dictum sapien, mollis. Vulputate sit id accumsan, ultricies. In ultrices malesuada elit mauris.",
  },
  {
    title: "the best financial accounting app ever!",
    description:
      "\u201CArcu at dictum sapien, mollis. Vulputate sit id accumsan, ultricies. In ultrices malesuada elit mauris.",
  },
];

export default function FAQ() {
  return (
    <div className="relative my-12 lg:my-20">
      <span className="text-[#ff5555] text-lg tracking-[2px]">FAQ</span>
      <h1 className="text-[32px] leading-[32px] sm:text-[40px] sm:leading-[40px] lg:text-[48px] lg:leading-12 w-full md:w-1/2 font-bold mb-6 lg:mb-10 capitalize">
        Frequently asked questions
      </h1>
      <img
        src={sparkle}
        alt="sparkle"
        width={64}
        height={64}
        className="absolute top-14 left-3/5 -translate-x-1/2 max-lg:hidden"
      />
      <div className="gap-4 lg:gap-5 grid grid-cols-1 md:grid-cols-2">
        {questions.map((q, index) => {
          const pairIndex = Math.floor(index / 2);
          const isRedDesktop =
            pairIndex % 2 !== 0 ? index % 2 === 1 : index % 2 === 0;
          const isRedMobile = index % 2 === 0;
          return (
            <div
              key={q.title + index}
              className={cn(
                "rounded-lg p-5 lg:p-[30px] flex flex-col gap-2 transition-colors duration-300",
                isRedMobile
                  ? "bg-[#ff5555] text-white"
                  : "bg-transparent text-black",
                isRedDesktop
                  ? "md:bg-[#ff5555] md:text-white"
                  : "md:bg-transparent md:text-black",
              )}
            >
              <h1 className="text-2xl lg:text-[28px] leading-7 font-semibold capitalize">
                {q.title}
              </h1>
              <p className="text-base lg:text-lg">{q.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
