import { memo } from "react";

const Palestine = () => {
  return (
    <>
      <div className="h-8 bg-black text-white grid place-items-center">
        <p>Free Palestine</p>
      </div>
      <div className="grid grid-cols-4 h-2.5">
        <div className="bg-[#EE2A35]"></div>
        <div className="bg-black"></div>
        <div className="bg-white"></div>
        <div className="bg-[#009736]"></div>
      </div>
    </>
  );
};

export default memo(Palestine);
