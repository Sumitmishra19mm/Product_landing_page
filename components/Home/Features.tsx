import React from "react";
import { FaFingerprint } from "react-icons/fa";
import { MdNotifications, MdOutlineTouchApp } from "react-icons/md";
import { HiOutlineChat } from "react-icons/hi";
import { IoAppsOutline, IoWifiOutline } from "react-icons/io5";
const featureData = [
    {
        title: "Touch to buy",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis culpa expedita dignissimos.",
        icon: <MdOutlineTouchApp className="w-12 h-12 text-pink-600 mx-auto" />,
    },
    {
        title: "Secure data",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis culpa expedita dignissimos.",
        icon: <FaFingerprint className="w-12 h-12 text-pink-600 mx-auto" />,
    },
    {
        title: "Instant Chat",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis culpa expedita dignissimos.",
        icon: < HiOutlineChat className="w-12 h-12 text-pink-600 mx-auto" />,
    },
    {
        title: "Live Notification",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis culpa expedita dignissimos.",
        icon: <MdNotifications className="w-12 h-12 text-pink-600 mx-auto" />,
    },
    {
        title: "Wifi Support",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis culpa expedita dignissimos.",
        icon: < IoWifiOutline className="w-12 h-12 text-pink-600 mx-auto" />,
    },
    {
        title: "App Watch",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis culpa expedita dignissimos.",
        icon: < IoAppsOutline className="w-12 h-12 text-pink-600 mx-auto" />,
    },
];

const Features = () => {
  return (
    <div className="pt-16 pb-16">
      <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {featureData.map((feature, index) => {
          return (
            <div  data-aos="fade-up" data-aos-delay={index * 100} data-aos-anchor-placement="top-center" key={index} className="text-center mx-auto">
              {/* Icon */}
              <div className="mx-auto text-center">{feature.icon}</div>

              {/* Title */}
              <h1 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                {feature.title}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-4">{feature.description }</p>
            </div>
          );
        })}
        </div>
        </div>
  );
};
export default Features;