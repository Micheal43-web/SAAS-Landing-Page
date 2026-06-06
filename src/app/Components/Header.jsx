

"use client"


import Image from "next/image";
import Link from "next/link";
import { useContext, useState } from "react";
import Logo from "./../../../public/Logo.png"
import GreenBtn from "./GreenBtn";






function Header() {
  const [menuOpen, setMenuOpen] = useState(false)





  return (
    <nav className="z-1000 pl-5 pr-1 md:px-7.5 rounded-full mt-5   bg-black py-1 md:py-3 mx-5 md:mx-25 flex items-center justify-between relative">

      <div className="flex text-white items-center gap-3 ">
        <Image
          src={Logo}
          width={20}
          height={20}
          alt="Logo"
        />
        <span>Investo</span>
      </div>

      <div className="hidden text-white  lg:flex items-center rounded-full px-5 py-1 gap-3">
        <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium  ">
          About
        </Link>
        <Link href="" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium  ">
          Services
        </Link>

        <Link href="" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium  ">
          Pricing
        </Link>
        <Link href="" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium ">
          Contact
        </Link>




      </div>


      <div className="hidden lg:block">
        <GreenBtn title={"Download App"} />
      </div>


      <div className="btnsMob  flex items-center gap-4 lg:hidden">

        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden flex flex-col gap-1.5 scale-90 cursor-pointer rounded-full bg-green-500  border-0 p-3">
          <span className={`block w-6 h-0.5 bg-black transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {menuOpen && (
        <div className="absolute backdrop-blur-md  md:backdrop-blur-none top-full left-0 w-full rounded-b-3xl   flex flex-col p-5 gap-1 md:hidden z-50">
          <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium  ">
            About
          </Link>
          <Link href="" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium  ">
            Services
          </Link>

          <Link href="" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium  ">
            Pricing
          </Link>
          <Link href="" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium mb-5">
            Contact
          </Link>

          <GreenBtn title={"Download App"} />




        </div>



      )}
    </nav>
  );






}

export default Header;