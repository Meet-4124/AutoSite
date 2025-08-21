// components/layout/DashboardCards.jsx
import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

export default function DashboardCards({
  left,        // tall left card (Your Sites / Monitored / Connected)
  topMiddle,   // small card (Security Status / Content Stats)
  topRight,    // large card (Web Vitals / Trends)
  bottomWide,  // log card
  className,   // optional extra classes
  variants,    // framer-motion variants for container
  initial = "hidden",
  animate = "visible",
}) {
  return (
    <motion.div
      variants={variants}
      initial={initial}
      animate={animate}
      className={clsx("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6", className)}
    >
      {/* Left card - spans 2 cols on md, 4 cols on lg, 2 rows */}
      <div className="md:col-span-2 lg:col-span-4 lg:row-span-2">
        {left}
      </div>
      
      {/* Top Middle card - spans 1 col on md, 3 cols on lg, positioned immediately after left card */}
      <div className="md:col-span-1 lg:col-span-3 ">
        {topMiddle}
      </div>
      
      {/* Top Right card - spans 2 cols on md, 5 cols on lg, increased width */}
      <div className="md:col-span-2 lg:col-span-5">
        {topRight}
      </div>
      
      {/* Bottom Wide card - spans 2 cols on md, 8 cols on lg, fills remaining space */}
      <div className="md:col-span-2 lg:col-span-8">
        {bottomWide}
      </div>
    </motion.div>
  );
}
