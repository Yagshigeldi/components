import { memo } from "react";
import logo from "../assets/Group 126.svg";

const Header = () => {
  return (
    <div>
        <header className="py-5 bg-[#FFF2E1]">
            <div className="container max-w-310 w-full mx-auto px-5">
                <nav className="flex justify-between items-center">
                    <a href="/index.html">
                    <img src={logo} alt="" />
                    </a>
                    <ul className="flex gap-10 items-center">
                        <li>
                            <a className="text-[22px] font-normal hover:text-[#F48C06]">
                                Home
                            </a>
                        </li>
                        <li>
                            <a className="text-[22px] font-normal hover:text-[#F48C06]">
                                Careers
                            </a>
                        </li>
                        <li>
                            <a className="text-[22px] font-normal hover:text-[#F48C06]">
                                Blog
                            </a>
                        </li>
                        <li>
                            <a className="text-[22px] font-normal hover:text-[#F48C06]">
                                About Us
                            </a>
                        </li>
                        <li>
                            <button className="w-40 p-2.5 rounded-[80px] bg-white text-[#6C6C6C] text-[22px] hover:bg-[#F48C06] hover:text-white">Login</button>
                        </li>
                        <li>
                            <button className="w-40 p-2.5 rounded-[80px] bg-[#F48C06] text-black text-[22px] hover:bg-white hover:text-black">Sign Up</button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    </div>
  );
};

export default memo(Header);
