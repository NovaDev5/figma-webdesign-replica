"use client";

import Image from "next/image";
import CompanyLogo1 from "@/public/images/companylogo1.png";
import CompanyLogo2 from "@/public/images/companylogo2.png";
import CompanyLogo3 from "@/public/images/companylogo3.png";
import CompanyLogo4 from "@/public/images/companylogo4.png";
import CompanyLogo5 from "@/public/images/companylogo5.png";
import CompanyLogo6 from "@/public/images/companylogo6.png";
import CompanyLogo7 from "@/public/images/companylogo7.png";

export function CompanyCarousel() {
  const logos = [
    CompanyLogo1,
    CompanyLogo2,
    CompanyLogo3,
    CompanyLogo4,
    CompanyLogo5,
    CompanyLogo6,
    CompanyLogo7,
  ];

  const loopLogos = [...logos, ...logos, ...logos]; // 🔥 duplicate for seamless loop

  return (
    <div className="overflow-hidden w-full">
      <div className="flex gap-10 w-max animate-[scroll_25s_linear_infinite] hover:[animation-play-state:paused]">
        {loopLogos.map((logo, index) => (
          <Image
            key={index}
            src={logo}
            alt={`Company logo ${index}`}
            width={80}
            height={80}
            className="flex-shrink-0 object-contain"
          />
        ))}
      </div>
    </div>
  );
}
