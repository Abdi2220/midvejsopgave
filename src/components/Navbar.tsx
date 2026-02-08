"use client"

import Submit from "@/app/form/Submit";
import Link from "next/link";
import { useState } from "react";


const Navbar = () => {

  const [isModalOpen, setModalOpen] = useState(false)

  const handleOpenModal = () => {
    setModalOpen(true)             // open 
  }


  const handleCloseModal = () => {
    setModalOpen(false)             // close
  }


  return (


    <nav className="p-4 mx-auto w-full rounded-4xl mt-8">

      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="font-bold text-lg ml-15">
          <Link href="/">
            <img
              src="/assets/images/logo-final.png" alt=""
              className="h-10 w-auto"
            />
          </Link>
        </div>



        {/* nav links */}
        <ul className="flex justify-center gap-16 text-white border border-white mx-auto w-fit rounded-4xl  p-4">
          <li>
            <Link href="/about" className="hover:text-gray-400">
              About
            </Link>
          </li>
          <li>
            <Link href="/tours" className="hover:text-gray-400">
              Tours
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-gray-400">
              Contact
            </Link>
          </li>
        </ul>

        {/* Book a time */}
        <div>
          <button
            onClick={handleOpenModal}
            className="px-4 py-2 bg-white text-black rounded-4xl hover:bg-gray-400 mr-25"
          >
            Book a Time
          </button>
        </div>
      </div>


      {/* Modal Wrapper */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <Submit onClose={handleCloseModal} />
        </div>
      )}
    </nav>
  );
};

export default Navbar;











