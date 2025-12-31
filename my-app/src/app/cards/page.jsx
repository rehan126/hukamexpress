// components/ServiceCards.tsx
"use client";

import { FaPizzaSlice, FaBriefcase, FaGift, FaFileAlt, FaTools, FaPills, FaMobile, FaTshirt } from "react-icons/fa";
import { FaCakeCandles, FaHouse } from "react-icons/fa6";
import { GiHairStrands, GiKnifeFork } from "react-icons/gi";
import { MdOutlineLocalGroceryStore, MdOutlinePets } from "react-icons/md";
import { FiTool } from "react-icons/fi";
import { BsGift } from "react-icons/bs";

const services = [
  {
    title: "Food & Beverages",
    icon: <FaPizzaSlice />,
    description: "Fresh meals delivered fast",
    urdu: "کھانا اور کھلائے",
    color: "bg-orange-500",
  },
  {
    title: "Medicine & Healthcare",
    icon: <FaPills />,
    description: "Urgent medical supplies",
    urdu: "دوائیں اور صحت",
    color: "bg-blue-500",
  },
  {
    title: "Groceries & Daily Needs",
    icon: <FaBriefcase />,
    description: "Daily essentials delivered",
    urdu: "گروسری اور روزمرہ",
    color: "bg-green-500",
  },
  {
    title: "Documents & Parcels",
    icon: <FaFileAlt />,
    description: "Safe document delivery",
    urdu: "دستاویزات اور پارسل",
    color: "bg-purple-500",
  },
  {
    title: "Gifts & Special Items",
    icon: <FaGift />,
    description: "Special occasion deliveries",
    urdu: "تحائف اور خاص اشیاء",
    color: "bg-pink-500",
  },
  {
    title: "Emergency Items",
    icon: <FaTools />,
    description: "Urgent item delivery",
    urdu: "ایمرجنسی اشیاء",
    color: "bg-orange-600",
  },
  {
    title: "Electronics & Gadgets",
    icon: <FaMobile />,
    description: "Small tech items delivered fast",
    urdu: "الیکٹرونکس اور گیجٹس",
    color: "bg-pink-600",
  },
  {
    title: "Bakery & Sweets",
    icon: <FaCakeCandles />,
    description: "Cakes, pastries and desserts",
    urdu: "بیکری اور مٹھائیاں",
    color: "bg-yellow-400",
  },
  {
    title: "Restaurant Pickup",
    icon: <GiKnifeFork />,
    description: "Restaurant orders delivered",
    urdu: "ریسٹورنٹ پک اپ",
    color: "bg-blue-600",
  },
  {
    title: "Clothing & Personal Items",
    icon: <FaTshirt />,
    description: "Clothes, shoes, and accessories",
    urdu: "کپڑے اور ذاتی اشیاء",
    color: "bg-green-600",
  },
  {
    title: "Household & Cleaning",
    icon: <FaHouse />,
    description: "Cleaning and home essentials",
    urdu: "گھریلو اور صفائی کی اشیاء",
    color: "bg-purple-600",
  },
  {
    title: "Hardware & Tools",
    icon: <FaTools />,
    description: "Small tools and hardware items",
    urdu: "ہارڈ ویئر اور ٹولز",
    color: "bg-gray-400",
  },
  {
    title: "Pet Care",
    icon: <MdOutlinePets />,
    description: "Pet care products delivered",
    urdu: "پالتو جانور کی دیکھ بھال",
    color: "bg-blue-400",
  },
  {
    title: "Baby Products",
    icon: <MdOutlinePets />,
    description: "Baby essentials at your doorstep",
    urdu: "بچوں کی مصنوعات",
    color: "bg-pink-300",
  },
  {
    title: "Salon & Care",
    icon: <GiHairStrands />,
    description: "Beauty and grooming products",
    urdu: "سیلون اور دیکھ بھال",
    color: "bg-purple-400",
  },
  {
    title: "Stationery & Office Supplies",
    icon: <MdOutlineLocalGroceryStore />,
    description: "Office essentials delivered",
    urdu: "اسٹیشنری اور دفتر کے سامان",
    color: "bg-yellow-300",
  },
  {
    title: "Repair & Spare Items",
    icon: <FiTool />,
    description: "Repair and spare items delivered",
    urdu: "مرمت اور پرزہ جات",
    color: "bg-red-400",
  },
  {
    title: "Custom Errands",
    icon: <BsGift />,
    description: "Personal errands done for you",
    urdu: "حسب ضرورت کام",
    color: "bg-green-400",
  },
];

export default function ServiceCards() {
  return (
    <div className="px-15">
      {/* Heading Section */}
      <div className="flex flex-col mt-10 text-center w-full mb-12">
        <h1 className="sm:text-3xl text-2xl font-semibold title-font mb-4 text-gray-900">
          What We Can Deliver?
        </h1>
        <p className="lg:w-2/3 mx-auto text-3xl">
          ہم کیا پہنچا سکتے ہیں؟
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex flex-col p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <div
              className={`w-12 h-12 flex items-center justify-center text-white rounded-lg ${service.color}`}
            >
              {service.icon}
            </div>
            <h2 className="mt-4 font-bold text-lg">{service.title}</h2>
            <p className="text-blue-600 font-light mt-2 text-right">{service.urdu}</p>
            <p className="text-gray-500 font-light mt-1">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
