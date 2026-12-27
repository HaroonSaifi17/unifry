import brandLogo from "@/assets/icons/brand-logo.svg";
import sparkle from "@/assets/icons/sparkle.svg";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

const navigation = [
  { label: "Home", href: "home" },
  { label: "About Us", href: "about" },
  { label: "FAQ", href: "faq" },
  { label: "Features", href: "features" },
];

export default function Header() {
  return (
    <>
      <motion.header
        className="relative z-50 flex justify-between items-center w-full pt-4 md:pt-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex items-center gap-x-4 lg:gap-x-12">
          <motion.img
            src={brandLogo}
            alt="Uifry"
            width={100}
            height={100}
            className="w-20 md:w-[100px]"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
          <nav className="hidden lg:block">
            <ul className="flex items-center text-xl gap-x-6">
              {navigation.map((item, i) => (
                <motion.li
                  key={item.label}
                  className="cursor-pointer hover:text-[#ff5555] transition-colors"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.35 }}
                  whileHover={{ y: -2 }}
                >
                  <a href={`#${item.href}`}>{item.label}</a>
                </motion.li>
              ))}
            </ul>
          </nav>
        </div>

        <motion.a
          href="#download"
          className="hidden lg:flex items-center justify-center h-[60px] bg-black rounded-lg text-lg w-[180px] text-white cursor-pointer"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.35 }}
          whileHover={{ scale: 1.04, backgroundColor: "#ff5555" }}
          whileTap={{ scale: 0.97 }}
        >
          Download
        </motion.a>

        {/* Mobile nav */}
        <Sheet>
          <SheetTrigger
            render={
              <motion.button
                className="lg:hidden flex items-center justify-center size-11 rounded-lg hover:bg-black/5 active:bg-black/10 transition-colors cursor-pointer"
                aria-label="Open menu"
                whileTap={{ scale: 0.9 }}
              />
            }
          >
            <Menu className="size-6 text-foreground" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[300px] sm:w-[350px] bg-background border-l border-border/50"
          >
            <SheetHeader className="pb-2">
              <SheetTitle>
                <img src={brandLogo} alt="Uifry" width={80} height={80} />
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-2 mt-2">
              {navigation.map((item) => (
                <SheetClose
                  key={item.label}
                  render={<a href={`#${item.href}`} />}
                >
                  <span className="block px-4 py-3.5 text-lg font-medium rounded-xl text-foreground hover:bg-black/5 hover:text-[#ff5555] transition-colors cursor-pointer">
                    {item.label}
                  </span>
                </SheetClose>
              ))}
              <div className="mt-6 px-2">
                <SheetClose
                  render={
                    <a href="#download" className="flex items-center justify-center w-full h-[52px] bg-black rounded-lg text-white text-lg font-medium hover:bg-[#ff5555] cursor-pointer transition-colors active:scale-[0.98]" />
                  }
                >
                  Download
                </SheetClose>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </motion.header>

      {/* Sparkle decorations — outside the header so they position against the outer 1440px container */}
      <motion.img
        className="absolute top-14 right-14 max-lg:hidden pointer-events-none"
        src={sparkle}
        alt=""
        width={64}
        height={64}
        animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        className="absolute top-28 left-14 -rotate-45 max-lg:hidden pointer-events-none"
        src={sparkle}
        alt=""
        width={48}
        height={48}
        animate={{ rotate: [-45, -30, -60, -45], scale: [1, 1.15, 1] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </>
  );
}
