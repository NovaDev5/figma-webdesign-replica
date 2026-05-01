"use client";

import { usersreviewlist } from "@/data/stats";
import Companylogo from "@/public/images/companylogo4.png";
import Image from "next/image";
import { motion } from "motion/react";

export function UsersReview() {
  const loopData = [...usersreviewlist, ...usersreviewlist];

  return (
    <div className="overflow-hidden w-full">
      <div className="flex gap-6 w-max animate-[scroll_25s_linear_infinite] hover:[animation-play-state:paused]">
        {loopData.map((item, index) => (
          <motion.div
            whileHover={{ scale: 1.5 }}
            key={index}
            className="flex-shrink-0 w-[300px] md:w-[320px] lg:w-[350px] bg-blue-600 px-6 py-5 rounded-xl"
          >
            {/* Static review */}
            <p className="text-white text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Praesentium dolore aliquid doloremque neque eius repudiandae
              aliquam alias blanditiis a ut.
            </p>

            {/* Profile */}
            <div className="flex items-center gap-4 mt-4">
              <Image
                src={Companylogo}
                alt="CompanyProfile"
                width={60}
                height={60}
                className="rounded-full"
              />

              <div className="flex flex-col text-white">
                <h3 className="font-bold text-base leading-tight">
                  {item.brandname}
                </h3>
                <p className="text-xs opacity-70">{item.companyname}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
