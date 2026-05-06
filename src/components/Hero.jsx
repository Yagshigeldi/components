import { memo } from "react";
import hero from "../assets/lovely-teenage-girl-with-curly-hair-posing-yellow-tshirt-min 1.png";
import video from "../assets/Group 4.png";

const Hero = () => {
  return (
    <div className="bg-[#FFF2E1]">
      <div className="container max-w-310 w-full mx-auto px-5">
        <div className="flex items-center">
          <div className="mt-40 flex flex-col gap-8">
            <h1 className="text-[54px] text-[#2F327D] font-semibold max-w-lg">
              <span className="text-[#F48C06]">Studying</span> Online is now
              much easier
            </h1>
            <p className="text-[24px] text-[#464646] max-w-md">
              Skilline is an interesting platform that will teach you in more an
              interactive way
            </p>
            <div className="flex items-center gap-4">
              <button className="px-6 py-3 rounded-[100px] bg-[#F48C06] text-white font-semibold">
                Join for free
              </button>
              <img src={video} alt="" />
              <p>Watch how it works</p>
            </div>
          </div>
          <div>
            <img className="w-136" src={hero} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Hero);
