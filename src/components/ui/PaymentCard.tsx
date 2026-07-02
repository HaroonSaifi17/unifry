import userIcon from "@/assets/icons/user-icon.svg";

export default function PaymentCard() {
  return (
    <div className="p-2.5 rounded-lg bg-white flex justify-between shadow w-[200px] absolute left-[58%] top-[45%] -translate-1/2 z-20">
      <div className="flex items-center gap-x-3 ">
        <img
          src={userIcon}
          alt="user"
          width={40}
          height={40}
          className="rounded-lg"
        />
        <div className="nunito space-y-1.5">
          <b className="text-[14px]">$560.00</b>
          <p className="text-[9px] text-[#888B92]">from Adam</p>
        </div>
      </div>
      <span className="text-[#ff0000] text-[7.5px]">On Hold</span>
    </div>
  );
}
