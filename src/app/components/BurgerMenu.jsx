"use client";

import { useState } from "react";

export default function Test() {
  const [isActive, setIsActive] = useState(false);

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  return (
    <>
      <style jsx>{`
        @import url("https://fonts.googleapis.com/css?family=Open+Sans");

        .burgersection {
          display: block;
          position: absolute;
          left: 50%;
          transform: translate(-50%, -50%) rotate(0deg);
          height: 10%;
          width: 70%;
          transform-origin: 50% 50%;
          transition: top 0.4s ease 0.4s, transform 0.4s ease 0.4s;
        }

        .burgersection:before,
        .burgersection:after {
          content: "";
          display: block;
          height: 40%;
          background: white;
          position: absolute;
          top: 50%;
          transform: translate(0%, -45%);
          transition: background 0.2s ease, box-shadow 0.2s ease;
        }

        .burgersection:before {
          left: 0;
          width: calc(-1px + 75%);
          border-radius: 10px 0px 0px 10px;
        }

        .burgersection:after {
          right: 0;
          width: calc(-1px + 25%);
        }

        .burger:hover .bun.top:before {
          background: #fee;
          box-shadow: #f00 0px 0px 10px 1px;
        }

        .burger:hover .bun.bottom:before {
          background: #dff;
          box-shadow: #0ff 0px 0px 10px 1px;
        }

        .burger:hover .filling:before {
          background: #efe;
          box-shadow: #0f0 0px 0px 10px 1px;
        }

        .bun.top {
          top: 25%;
        }

        .bun.bottom {
          top: 75%;
        }

        .filling {
          top: 50%;
          transform: translate(-50%, -50%) rotate(180deg);
          animation: green-ls-out 0.8s ease forwards;
        }

        .burger.active .bun {
          border-radius: 3px;
          top: 50%;
          transition: top 0.4s ease, transform 0.4s ease;
        }

        .burger.active .bun.top {
          transform: translate(-50%, -50%) rotate(-225deg);
        }

        .burger.active .bun.bottom {
          transform: translate(-50%, -50%) rotate(405deg);
        }

        .burger.active .filling {
          transform: translate(-50%, -50%) rotate(-90deg);
          animation: green-ls-in 0.8s ease forwards;
        }

        .nav-item-blue {
          background: #e6f9ff;
          box-shadow: #4df 0px 0px 0px 2px;
        }

        .nav-item-blue:hover {
          box-shadow: #4df 0px 0px 20px 2px;
          text-shadow: #4df 0px 0px 6px, #4df 0px 0px 10px;
        }

        .nav-item-green {
          background: #e6ffe6;
          box-shadow: #0f0 0px 0px 0px 2px;
        }

        .nav-item-green:hover {
          box-shadow: #0f0 0px 0px 20px 2px;
          text-shadow: #0f0 0px 0px 6px, #0f0 0px 0px 10px;
        }

        .nav-item-red {
          background: #ffe6e6;
          box-shadow: #f00 0px 0px 0px 2px;
        }

        .nav-item-red:hover {
          box-shadow: #f00 0px 0px 20px 2px;
          text-shadow: #f00 0px 0px 6px, #f00 0px 0px 10px;
        }

        .nav-item-yellow {
          background: #ffffe6;
          box-shadow: #ff0 0px 0px 0px 2px;
        }

        .nav-item-yellow:hover {
          box-shadow: #ff0 0px 0px 20px 2px;
          text-shadow: #ff0 0px 0px 6px, #ff0 0px 0px 10px;
        }

        .nav-item-purple {
          background: #ffe6ff;
          box-shadow: #c0c 0px 0px 0px 2px;
        }

        .nav-item-purple:hover {
          box-shadow: #c0c 0px 0px 20px 2px;
          text-shadow: #c0c 0px 0px 6px, #c0c 0px 0px 10px;
        }

        @keyframes green-ls-in {
          0% {
            transform: translate(-50%, -50%) rotate(180deg);
          }
          50% {
            transform: translate(-50%, -50%) rotate(-90deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(-90deg) translate(200%, 0%);
          }
        }

        @keyframes green-ls-out {
          0% {
            transform: translate(-50%, -200%) rotate(-90deg);
          }
          50% {
            transform: translate(-50%, -50%) rotate(-90deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(180deg);
          }
        }

        @keyframes fadein {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .fade-in {
          animation: fadein 0.2s ease 1s forwards;
        }
      `}</style>

      <div className="w-12 h-12">
        <div
          className={`cursor-pointer opacity-0 fade-in overflow-hidden relative w-full h-full ${
            isActive ? "active burger" : "burger"
          }`}
          onClick={toggleMenu}
        >
          <div className="bun top burgersection"></div>
          <div className="filling burgersection"></div>
          <div className="bun bottom burgersection"></div>
        </div>
      </div>

      <nav
        className={`bg-[#111] text-white absolute top-20 bottom-0 pr-4 w-[300px] transition-transform duration-200 ease-in-out ${
          isActive ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ fontFamily: "'Open Sans', sans-serif" }}
      >
        <ul className="list-none p-0 m-0">
          <li className="nav-item-blue text-[1.75em] leading-[1.25em] p-0 pl-0 my-4 mx-0 w-0 rounded-r-full transition-all duration-200 ease-in-out hover:w-full hover:pr-4 hover:pl-0 hover:text-black">
            <a
              href="#"
              className="block no-underline w-[300px] text-inherit pl-4"
            >
              Home
            </a>
          </li>
          <li className="nav-item-green text-[1.75em] leading-[1.25em] p-0 pl-0 my-4 mx-0 w-0 rounded-r-full transition-all duration-200 ease-in-out hover:w-full hover:pr-4 hover:pl-0 hover:text-black">
            <a
              href="#"
              className="block no-underline w-[300px] text-inherit pl-4"
            >
              Characters
            </a>
          </li>
          <li className="nav-item-red text-[1.75em] leading-[1.25em] p-0 pl-0 my-4 mx-0 w-0 rounded-r-full transition-all duration-200 ease-in-out hover:w-full hover:pr-4 hover:pl-0 hover:text-black">
            <a
              href="#"
              className="block no-underline w-[300px] text-inherit pl-4"
            >
              Movies
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
