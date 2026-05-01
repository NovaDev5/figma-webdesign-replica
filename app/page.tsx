"use client";
import { appfeatures, appguide } from "@/data/stats";
import Image from "next/image";
import AppleComputer from "@/public/images/Apple-Computer.png";
import { CompanyCarousel } from "@/components/company-carousel";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Chart03Icon,
  DatabaseLightningIcon,
  LockedIcon,
  ShuffleIcon,
} from "@hugeicons/core-free-icons";
import { UsersReview } from "@/components/users-review";
import VideoPhoto from "@/public/images/video.png";
import mackbooklaptop from "@/public/images/mackbook-laptop.jpg";
import Companylogo from "@/public/images/companylogo4.png";
import IphoneMockUp from "@/public/images/iphonemockup2.png";
import IphoneMockUp4 from "@/public/images/iphonemockup4.png";
import CreatixLogo from "@/public/images/creatix-logo.png";
import { motion } from "motion/react";
import Iphonemockup5 from "@/public/images/iphonemockup5.png";
import Macbookmockup2 from "@/public/images/mackbookmockup2.png";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-bg-primary font-sans overflow-x-hidden">
      <motion.div
        className="flex items-center justify-between w-full mt-4 px-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="flex items-center gap-2">
          <Image className="h-10 w-23 mt-4 ml-5" src={CreatixLogo} alt="Logo" />
        </div>
        <ul className="flex gap-6 text-white text-[20px] list-none font-dm-sans">
          <li>HOME</li>
          <li>ABOUT</li>
          <li>PRICING</li>
          <li>TOKEN</li>
          <li>BLOG</li>
          <li>SUPPORT</li>
        </ul>
        <motion.button
          className="bg-blue-600 px-4 py-2 text-white rounded-full font-dm-sans"
          whileHover={{ scale: 1.2 }}
        >
          DOWNLOAD NOW
        </motion.button>
      </motion.div>
      <motion.div
        className="flex flex-row mt-25"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="flex flex-col justify-center mx-12.5">
          <h2 className="font-dm-sans text-[40px] text-white">
            {" "}
            Buy trade and hold 350
          </h2>
          <h2 className="font-dm-sans text-[40px] text-white">
            {" "}
            Cryptocurrencies
          </h2>
          <p className="mr-25 text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta
            dolore rem quis repellendus! Eius, facilis aut iure veniam tempora
            odio autem sint quae repudiandae deleniti placeat sapiente magni rem
            inventore?
          </p>
          <div className="flex flex-row justify-items-start mt-5">
            <motion.button
              className="bg-blue-600 px-5 py-2.5 rounded-full mr-2.5 text-white"
              whileHover={{ scale: 1.1 }}
            >
              {" "}
              DOWNLOAD APP
            </motion.button>
            <motion.button
              className="bg-gray-500 px-5 py-2.5 rounded-full text-white"
              whileHover={{ scale: 1.1 }}
            >
              VIEW PRICING
            </motion.button>
          </div>
        </div>
        <Image
          src={Macbookmockup2}
          alt="Computer Image"
          className="w-142.75 h-90.25 ml-auto relative -right-40"
        />
      </motion.div>
      <div className="flex flex-col mt-12.5 mb-25">
        <h3 className="text-white self-center mb-5">
          {" "}
          Finance flow has been featured on
        </h3>
        <CompanyCarousel />
      </div>
      <div className="flex flex-col">
        <h2 className="text-white font-dm-sans self-center text-[25px]">
          Build your Portfolio
        </h2>
        <p className="mx-50 text-white font-dm-sans self-center">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt
          officia unde possimus dolore? Tenetur, esse repellat? Dicta, labore
          minima nam ab explicabo illum sint ex saepe neque ipsum accusamus
          modi.
        </p>
        <div className="flex flex-row mt-17.5 mb-25 self-center">
          <div className="flex flex-col h-125 w-87.5 mr-5">
            <motion.div
              className="flex flex-col h-80 w-87.5 bg-blue-950 mb-3.5 rounded-[50px] py-4"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-col p-2 bg-blue-600 h-10 w-10 ml-5 mt-5 rounded-lg">
                <HugeiconsIcon icon={ShuffleIcon} />
              </div>
              <h3 className="text-white ml-4 mt-2 font-semibold">
                SEND AND RECEIVE
              </h3>
              <p className="mx-4 text-white">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae
                porro, consequatur, et accusantium numquam repellendus veniam
                quibusdam, nesciunt ex perspiciatis eum quisquam alias eos
              </p>
            </motion.div>
            <motion.div
              className="flex flex-col h-70 w-87.5 bg-blue-950 mb-3.5 rounded-[50px] py-4"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-col p-2 bg-blue-600 h-10 w-10 ml-5 mt-5 rounded-lg">
                <HugeiconsIcon icon={ShuffleIcon} />
              </div>
              <h3 className="text-white ml-4 mt-2 font-semibold">
                SEND AND RECEIVE
              </h3>
              <p className="mx-4 text-white">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae
                porro, consequatur, et accusantium numquam repellendus veniam
                quibusdam, nesciunt ex perspiciatis eum quisquam alias eos
              </p>
            </motion.div>
          </div>
          <motion.div
            className="flex flex-col h-125 w-87.5 bg-blue-600 mr-5 rounded-[50px]"
            initial={{ opacity: 0, scale: 0.2 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-white font-dm-sans mt-10 font-semibold ml-5">
              DOWNLOAD ON IOS
            </h3>
            <p className="text-white  ml-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel
              delectus ducimus recusandae reprehenderit nam fuga quo dolore
            </p>
            <Image src={IphoneMockUp} alt="Iphone Mockup" />
          </motion.div>
          <div className="flex flex-col h-125 w-87.5">
            <motion.div
              className="flex flex-col h-70 w-87.5 bg-blue-950 mb-3.5 rounded-[50px] py-4"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-col p-2 bg-blue-600 h-10 w-10 ml-5 mt-5 rounded-lg">
                <HugeiconsIcon icon={ShuffleIcon} />
              </div>
              <h3 className="text-white ml-4 mt-2 font-semibold">
                SEND AND RECEIVE
              </h3>
              <p className="mx-4 text-white">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae
                porro, consequatur, et accusantium numquam repellendus veniam
                quibusdam, nesciunt ex perspiciatis eum quisquam alias eos
              </p>
            </motion.div>
            <motion.div
              className="flex flex-col h-70 w-87.5 bg-blue-950 mb-7.5 rounded-[50px] py-4"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-col p-2 bg-blue-600 h-10 w-10 ml-5 mt-5 rounded-lg">
                <HugeiconsIcon icon={ShuffleIcon} />
              </div>
              <h3 className="text-white ml-4 mt-2 font-semibold">
                SEND AND RECEIVE
              </h3>
              <p className="mx-4 text-white">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae
                porro, consequatur, et accusantium numquam repellendus veniam
                quibusdam, nesciunt ex perspiciatis eum quisquam alias eos
              </p>
            </motion.div>
          </div>
        </div>
        <motion.button
          className="flex flex-col bg-blue-600 px-5 py-4 rounded-full mx-100 self-center justify-center align-middle text-white"
          whileHover={{ scale: 1.1 }}
        >
          DOWNLOAD APP
        </motion.button>
      </div>
      <motion.div
        className="flex flex-row justify-between mt-25"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Image
          src={IphoneMockUp4}
          alt="Iphone Image"
          className="mr-2 ml-20 h-150 w-150"
        />
        <div className="flex flex-col ml-25 mr-10 self-center">
          <h2 className="text-white font-dm-sans text-[30px] self-start">
            Earn daily rewards on
          </h2>
          <h2 className="text-white font-dm-sans text-[30px] self-start">
            your idle tokens
          </h2>
          <p className="text-white font-dm-sans mr-10 self-start mb-10">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Placeat
            suscipit itaque maiores vel alias vero, dignissimos quo earum
            excepturi deleniti debitis possimus exercitationem ducimus sapiente
            mollitia reprehenderit non iure repudiandae!
          </p>
          {appfeatures.map((feature, index) => (
            <div className="flex flex-row mb-3" key={index}>
              <div className="flex justify-center p-1 bg-blue-600 rounded-sm">
                <div className="flex justify-center p-1.5 bg-blue-300 rounded-sm">
                  <HugeiconsIcon
                    icon={
                      feature.icon === "chart"
                        ? Chart03Icon
                        : feature.icon === "charge"
                          ? DatabaseLightningIcon
                          : feature.icon === "lock"
                            ? LockedIcon
                            : Chart03Icon
                    }
                  />
                </div>
              </div>
              <p className="text-white font-dm-sans self-center ml-2">
                {feature.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        className="flex flex-row justify-between mt-45 mb-50"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col ml-25 mr-10 self-center">
          <h2 className="text-white font-dm-sans text-[30px] self-start">
            Earn daily rewards on
          </h2>
          <h2 className="text-white font-dm-sans text-[30px] self-start">
            your idle token
          </h2>
          <p className="text-white font-dm-sans mr-10 self-start mb-10">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Placeat
            suscipit itaque maiores vel alias vero, dignissimos quo earum
            excepturi deleniti debitis possimus exercitationem ducimus sapiente
            mollitia reprehenderit non iure repudiandae!
          </p>
          {appfeatures.map((feature, index) => (
            <div className="flex flex-row mb-3" key={index}>
              <div className="flex justify-center p-1 bg-blue-600 rounded-sm">
                <div className="flex justify-center p-1.5 bg-blue-300 rounded-sm">
                  <HugeiconsIcon
                    icon={
                      feature.icon === "chart"
                        ? Chart03Icon
                        : feature.icon === "charge"
                          ? DatabaseLightningIcon
                          : feature.icon === "lock"
                            ? LockedIcon
                            : Chart03Icon
                    }
                  />
                </div>
              </div>
              <p className="text-white font-dm-sans self-center ml-2">
                {feature.label}
              </p>
            </div>
          ))}
        </div>
        <Image
          src={Macbookmockup2}
          alt="Iphone Image"
          className="mr-2 ml-20 h-150 w-150 relative -right-20"
        />
      </motion.div>
      <div className="h-100 bg-blue-700 mb-20 flex flex-row">
        <motion.div
          className="ml-25 mt-10"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-[30px] text-white">
            Explore endless possibilites
          </h2>
          <h2 className="text-[30px] text-white">with FinanceFlow</h2>
          <p className="text-white font-dm-sans mr-1">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Consequuntur labore rem repellat reprehenderit perferendis iusto
            eos, similique atque ratione illo accusantium excepturi harum
            voluptates aspernatur numquam. Quia excepturi consectetur facilis.
          </p>
          <button className="bg-white text-blue-600 px-5 py-2 mt-5 rounded-full font-bold">
            DOWNLOAD APP
          </button>
        </motion.div>
        <Image
          src={Iphonemockup5}
          alt="Iphone Image"
          className="h-120 w-200 relative bottom-5"
        />
      </div>

      <UsersReview />
      <div className="flex flex-row justify-between mt-45 mb-50">
        <motion.div
          className="flex flex-col ml-25 mr-10 self-center"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-white font-dm-sans text-[30px] self-start">
            Earn daily rewards on
          </h2>
          <p className="text-white font-dm-sans mr-10 self-start mb-10">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Placeat
            suscipit itaque maiores vel alias vero, dignissimos quo earum
          </p>
          {appguide.map((feature, index) => (
            <div className="flex flex-row mb-3" key={index}>
              <div className="flex justify-center p-1 bg-blue-600 rounded-sm">
                <div className="flex justify-center p-1.5 bg-blue-300 rounded-sm">
                  <HugeiconsIcon
                    icon={
                      feature.icon === "chart"
                        ? Chart03Icon
                        : feature.icon === "charge"
                          ? DatabaseLightningIcon
                          : feature.icon === "lock"
                            ? LockedIcon
                            : Chart03Icon
                    }
                  />
                </div>
              </div>
              <p className="text-white font-dm-sans self-center ml-2">
                {feature.label}
              </p>
            </div>
          ))}
        </motion.div>
        <Image
          src={VideoPhoto}
          alt="Iphone Image"
          className="mr-5 ml-20  h-100 w-250"
        />
      </div>
      <div className=" flex flex-col mt-10 mb-40">
        <h2 className="text-white font-dm-sans text-[50px] ml-20 mb-10">
          Browse our latest news
        </h2>
        <div className="flex flex-row self-center">
          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.2 }}
          >
            <div className="ml-10 -mb-5 rounded-b-[50px]">
              <Image
                src={mackbooklaptop}
                alt="Prducts Image"
                className="h-40 w-80 rounded-t-[30px]"
              />
            </div>
            <div className=" flex flex-col justify-centerpx-4 py-2 bg-blue-700 mx-30 rounded-full z-9999">
              <h3 className="text-white font-dm-sans font-semibold self-center">
                PRODUCTS
              </h3>
            </div>
            <div className="flex flex-col bg-blue-950 h-70 w-80 -mt-5 ml-10 rounded-b-[30px] text-white font-dm-sans">
              <h3 className="mt-7 text-[20px] font-semibold mx-2">
                The basics about
              </h3>
              <h3 className=" text-[20px] font-semibold mx-2">
                Cryptocurrency
              </h3>
              <p className="mx-2">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Molestias modi totam incidunt vel, error natus reiciendis! Porro
              </p>
              <div className="w-50 h-[0.2px] bg-white mx-auto mt-5"></div>
              <div className="flex flex-row ">
                <Image
                  src={Companylogo}
                  alt="CompanyProfile"
                  className="w-20 h-20 rounded-full"
                />
                <div className="flex flex-col self-center font-semibold text-white font-dm-sans">
                  <h3>CLAUDE</h3>
                  <h3>AI COMPANY</h3>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0, scale: 0.2 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.2 }}
          >
            <div className="ml-10 -mb-5 rounded-b-[50px]">
              <Image
                src={mackbooklaptop}
                alt="Prducts Image"
                className="h-40 w-80 rounded-t-[30px]"
              />
            </div>
            <div className=" flex flex-col justify-centerpx-4 py-2 bg-blue-700 mx-30 rounded-full z-9999">
              <h3 className="text-white font-dm-sans font-semibold self-center">
                PRODUCTS
              </h3>
            </div>
            <div className="flex flex-col bg-blue-950 h-70 w-80 -mt-5 ml-10 rounded-b-[30px] text-white font-dm-sans">
              <h3 className="mt-7 text-[20px] font-semibold mx-2">
                The basics about
              </h3>
              <h3 className=" text-[20px] font-semibold mx-2">
                Cryptocurrency
              </h3>
              <p className="mx-2">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Molestias modi totam incidunt vel, error natus reiciendis! Porro
              </p>
              <div className="w-50 h-[0.2px] bg-white mx-auto mt-5"></div>
              <div className="flex flex-row ">
                <Image
                  src={Companylogo}
                  alt="CompanyProfile"
                  className="w-20 h-20 rounded-full"
                />
                <div className="flex flex-col self-center font-semibold text-white font-dm-sans">
                  <h3>CLAUDE</h3>
                  <h3>AI COMPANY</h3>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.2 }}
          >
            <div className="ml-10 -mb-5 rounded-b-[50px]">
              <Image
                src={mackbooklaptop}
                alt="Prducts Image"
                className="h-40 w-80 rounded-t-[30px]"
              />
            </div>
            <div className=" flex flex-col justify-centerpx-4 py-2 bg-blue-700 mx-30 rounded-full z-9999">
              <h3 className="text-white font-dm-sans font-semibold self-center">
                PRODUCTS
              </h3>
            </div>
            <div className="flex flex-col bg-blue-950 h-70 w-80 -mt-5 ml-10 rounded-b-[30px] text-white font-dm-sans">
              <h3 className="mt-7 text-[20px] font-semibold mx-2">
                The basics about
              </h3>
              <h3 className=" text-[20px] font-semibold mx-2">
                Cryptocurrency
              </h3>
              <p className="mx-2">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Molestias modi totam incidunt vel, error natus reiciendis! Porro
              </p>
              <div className="w-50 h-[0.2px] bg-white mx-auto mt-5"></div>
              <div className="flex flex-row ">
                <Image
                  src={Companylogo}
                  alt="CompanyProfile"
                  className="w-20 h-20 rounded-full"
                />
                <div className="flex flex-col self-center font-semibold text-white font-dm-sans">
                  <h3>CLAUDE</h3>
                  <h3>AI COMPANY</h3>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="flex flex-col text-white font-dm-sans mb-10 ">
        <h2 className="text-[50px] ml-20 mb-10 self-center">
          Download our app
        </h2>
        <div className="flex flex-row self-center">
          <motion.div
            className="flex flex-col h-130 w-100 bg-blue-900 ml-20 rounded-[20px]"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.1 }}
          >
            <h2 className="text-[30px] ml-10 mt-10">Download for IOS</h2>
            <p className="ml-10">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Blanditiis dolorum cum, voluptates itaque possimus dolores,
            </p>
            <Image
              src={IphoneMockUp}
              alt="IphoneMockup"
              className="h-90 w-80 self-center"
            />
          </motion.div>
          <motion.div
            className="flex flex-col h-130 w-100 bg-blue-900 ml-20 rounded-[20px]"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.1 }}
          >
            <h2 className="text-[30px] ml-10 mt-10">Download for Android</h2>
            <p className="ml-10">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Blanditiis dolorum cum, voluptates itaque possimus dolores,
            </p>
            <Image
              src={IphoneMockUp}
              alt="IphoneMockup"
              className="h-90 w-80 self-center"
            />
          </motion.div>
        </div>
      </div>
      <motion.div
        className="w-full bg-blue-600 mt-20 px-6 md:px-16 py-16 text-white"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-black">YourBrand</h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Building next-generation tools for token creation, liquidity
              management, and decentralized growth. Designed for speed,
              security, and scalability.
            </p>
            <div className="flex gap-4 mt-2">
              <div className="w-8 h-8 rounded-full bg-white/20" />
              <div className="w-8 h-8 rounded-full bg-white/20" />
              <div className="w-8 h-8 rounded-full bg-white/20" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold mb-3">Product</h3>
              <ul className="space-y-2 text-sm text-white/80">
                <li className="hover:text-white cursor-pointer">
                  Token Creator
                </li>
                <li className="hover:text-white cursor-pointer">
                  Liquidity Manager
                </li>
                <li className="hover:text-white cursor-pointer">
                  Airdrop Tool
                </li>
                <li className="hover:text-white cursor-pointer">
                  Presale Launch
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3">Company</h3>
              <ul className="space-y-2 text-sm text-white/80">
                <li className="hover:text-white cursor-pointer">About</li>
                <li className="hover:text-white cursor-pointer">Careers</li>
                <li className="hover:text-white cursor-pointer">Blog</li>
                <li className="hover:text-white cursor-pointer">Contact</li>
              </ul>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 shadow-lg rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">Download Our App</h3>
              <p className="text-sm text-white/80">
                Manage your tokens, track performance, and execute trades
                seamlessly on mobile.
              </p>
            </div>

            <div className="flex gap-3 mt-6">
              <button className="px-4 py-2 text-sm font-semibold bg-blue-800 rounded-full hover:bg-blue-900 transition">
                App Store
              </button>
              <button className="px-4 py-2 text-sm font-semibold bg-blue-800 rounded-full hover:bg-blue-900 transition">
                Play Store
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 mt-12 pt-6 flex flex-col md:flex-row justify-between text-sm text-white/70">
          <p>© 2026 YourBrand. All rights reserved.</p>
          <div className="flex gap-6 mt-3 md:mt-0">
            <span className="hover:text-white cursor-pointer">Privacy</span>
            <span className="hover:text-white cursor-pointer">Terms</span>
            <span className="hover:text-white cursor-pointer">Security</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
