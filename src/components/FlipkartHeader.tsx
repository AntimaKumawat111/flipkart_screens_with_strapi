"use client";
import {
  Search,
  ShoppingCart,
  ChevronDown,
  Component,
  ArrowLeft,
  ArrowBigDown,
  TrendingUp,
  ShieldQuestionMark,
  Bell,
} from "lucide-react";
import CustomButton from "./Button";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

interface ToggleMoreDataProps {
  label: string;
  Icon: any;
  onClick?: () => void;
}

const FlipkartHeader = () => {
  const [moreOpen, setMoreOpen] = useState(false);
  const product = useSelector((state: any) => state.product.items);

  const [search, setSearch] = useState("");
  const [showList, setShowList] = useState(false);
  const router = useRouter();

  const filteredProducts =
    product
      ?.filter((item: any) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      )
      .sort((a: any, b: any) =>
        a.name.toLowerCase().startsWith(search.toLowerCase()) ? -1 : 1,
      ) || [];

  // console.log("fillterProducts->>>>>", filteredProducts);
  const ToggleMoreData = ({ label, Icon, onClick }: ToggleMoreDataProps) => {
    return (
      <>
        <p
          className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600 cursor-pointer"
          onClick={onClick}
        >
          <Icon className="h-5 w-5" />
          {label}
        </p>

        <div className="border-t border-gray-200 w-full my-2.5" />
      </>
    );
  };

  return (
    <>
      <header className="bg-blue-500 sticky top-0 z-50 shadow-md px-2">
        <div className="w-auto md:max-w-[1200px] mx-auto flex items-center gap-2 sm:gap-3  sm:px-4 py-2.5">
          <div className="hidden lg:flex flex-col items-start shrink-0">
            <span className="text-white text-lg sm:text-xl font-bold italic tracking-tight">
              Flipkart
            </span>
            <span className="text-[10px] text-white/70 -mt-1 hidden sm:flex items-center gap-0.5">
              Explore
              <span className="text-yellow-400 font-sans font-bold flex items-center gap-0.5">
                Plus <Component className="w-3 h-3" />
              </span>
            </span>
          </div>

          <div className="lg:hidden">
            <ArrowLeft className="w-5 h-5 text-white" />
          </div>

          <div className="flex flex-1 min-w-0 max-w-4/5 relative">
            <div className="flex items-center bg-white rounded-sm overflow-hidden w-full">
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowList(true);
                }}
                placeholder="Search for Products, Brands and More"
                className="flex-1 px-3 py-2 text-sm text-black outline-none"
              />

              <button className="px-3 py-2 text-blue-700">
                <Search className="w-5 h-5" />
              </button>
            </div>

            {showList && search && (
              <div className="absolute top-full left-0 w-full bg-white border shadow-lg mt-1 z-50 rounded-md max-h-64 overflow-y-auto">
                {filteredProducts.length > 0 ? (
                  filteredProducts.slice(0, 6).map((item: any) => (
                    <div
                      key={item.id}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setSearch(item.name);
                        setShowList(false);
                        router.push(`/product/${item.documentId}`);
                      }}
                    >
                      {item.name}
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-2 text-gray-400">
                    No products found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* buttons for desktop */}
          <div className="hidden lg:flex items-center gap-6 ml-auto">
            <CustomButton
              label="My Account"
              rightIcon={ChevronDown}
              iconSize={20}
            />
            <CustomButton label="Become a Seller" />
            <div className="relative">
              <CustomButton
                label="More"
                rightIcon={ChevronDown}
                iconSize={20}
                onClick={() => setMoreOpen((prev) => !prev)}
              />

              {moreOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white shadow-lg w-56 rounded-md z-50 px-5 py-4">
                  <ToggleMoreData
                    label="Notification Preferences"
                    Icon={Bell}
                  />
                  <ToggleMoreData
                    label="24 x 7 Customer Care"
                    Icon={ShieldQuestionMark}
                  />
                  <ToggleMoreData label="Advertise" Icon={TrendingUp} />
                  <ToggleMoreData label="Download App" Icon={ArrowBigDown} />
                </div>
              )}
            </div>
            <CustomButton label="Cart" leftIcon={ShoppingCart} iconSize={25} />

            <img
              src="/profile_placeholder.png"
              width={30}
              height={30}
              alt="Picture of the author"
              className="rounded-full"
              onClick={() => router.push("profile")}
            />
          </div>

          {/* cart Icon for mobile size */}
          <div className="lg:hidden ml-auto flex flex-row items-center justify-between">
            <CustomButton leftIcon={ShoppingCart} iconSize={30} />
            <img
              src="/profile_placeholder.png"
              width={40}
              height={40}
              alt="Picture of the author"
              className="rounded-full resize"
              onClick={() => router.push("profile")}
            />
          </div>
        </div>
      </header>
    </>
  );
};

export default FlipkartHeader;
