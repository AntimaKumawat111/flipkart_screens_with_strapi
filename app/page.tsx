"use client";
import FlipkartHeader from "@/src/components/FlipkartHeader";
import ProductCard from "@/src/components/ProductCard";
import { BASE_IMAGE_URL } from "@/src/helpers/api/api";
import { getProducts } from "@/src/redux/slices/productSlice";

import {
  ChevronDown,
  SlidersHorizontal,
  Square,
  SquareCheck,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ProductCardSkeleton } from "@/src/components/ProductCardSkeletion";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";

type CategoryKey = keyof typeof FillterData;
interface CategoriesProps {
  id: CategoryKey;
  label: string;
}

const FillterData = {
  Gender: ["Male", "Female"],
  Fabric: ["Shirt", "Pants", "T-Shirt", "Shoes"],
  Color: ["Red", "Green", "Blue", "Yellow", "Orange"],
  Type: ["Smooth", "Soft"],
  Brand: ["H&M", "ZARA", "PRADA"],
  Size: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
} as const;

const Divider = () => <div className="w-full bg-gray-400 h-[0.01rem] my-2.5" />;

export default function Home() {
  const product = useSelector((state: any) => state.product);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(
    null,
  );
  const [checked, setChecked] = useState(false);
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const handleCheckboxChange = (value: string) => {
    setCheckedItems(
      (prev) =>
        prev.includes(value)
          ? prev.filter((item) => item !== value) // uncheck
          : [...prev, value], // check
    );
  };

  const filtercolor = product?.items.filter(
    (i: any) => Array.isArray(i.color) && i.color.length > 0,
  );
  console.log("filtercolor is-", filtercolor);
  console.log("checked Items are", checkedItems);

  const Categories = ({ id, label }: CategoriesProps) => {
    const isOpen = activeCategory === id;
    return (
      <>
        <span
          className="flex flex-1 justify-between align-middle px-2 uppercase text-sm font-medium  cursor-pointer my-5"
          onClick={() => setActiveCategory(isOpen ? null : id)}
        >
          {label}
          <ChevronDown className="w-5 h-5" />
        </span>

        {isOpen &&
          FillterData[id]?.map((item: any) => (
            <span
              key={item}
              className="flex items-center gap-2 my-2 cursor-pointer px-2 text-md hover:text-blue-500 transform transition-transform duration-300"
            >
              <Checkbox
                checked={checkedItems.includes(item)}
                onCheckedChange={() => handleCheckboxChange(item)}
              />
              {item}
            </span>
          ))}
      </>
    );
  };

  const CategoriesForFillter = ({ id, label }: CategoriesProps) => {
    const isOpen = activeCategory === id;

    return (
      <div
        className={`rounded-sm border px-3 py-1 cursor-pointer flex items-center gap-2
        ${isOpen ? "border-blue-500 text-blue-500" : "border-gray-300"}`}
        onClick={() => setActiveCategory(isOpen ? null : id)}
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>
    );
  };

  const handleProductDetailScreen = (documentId: string) => {
    router.push(`/product/${documentId}`);
    // redirect(`./product/${documentId}`); // in next js we use redirect for change the router in server component
  };

  const filteredProducts =
    checkedItems.length === 0
      ? product?.items
      : product?.items?.filter((item: any) => {
          const productColors =
            item?.color?.map((c: any) => c.color.toLowerCase()) || [];

          return checkedItems.some((filter) =>
            productColors.includes(filter.toLowerCase()),
          );
        });

  return (
    <>
      <div className="min-h-screen">
        <FlipkartHeader />

        {product?.error ? (
          <div className="flex items-center justify-center h-screen">
            <span className="text-lg text-red-600">
              No Products Available !!!
            </span>
          </div>
        ) : (
          <>
            <div className="bg-white shadow-md shadow-blue-200 sm:hidden mx-2 my-2 px-2 py-2 rounded-md">
              <div
                className="flex justify-between items-center px-2 cursor-pointer"
                onClick={() =>
                  setFiltersOpen((prev) => {
                    const newState = !prev;
                    if (!newState) setActiveCategory(null);
                    return newState;
                  })
                }
              >
                <span className="mt-1">Filter</span>
                <SlidersHorizontal className="w-5 h-5" />
              </div>

              {filtersOpen && (
                <div className="my-3">
                  <div className="flex flex-wrap gap-3">
                    <CategoriesForFillter id="Gender" label="Gender" />
                    <CategoriesForFillter id="Fabric" label="Fabric" />
                    <CategoriesForFillter id="Color" label="Color" />
                    <CategoriesForFillter id="Type" label="Type" />
                    <CategoriesForFillter id="Brand" label="Brand" />
                    <CategoriesForFillter id="Size" label="Size" />
                  </div>

                  {/* Dropdown Section */}
                  {activeCategory && (
                    <div className="mt-4 border border-gray-100 p-4 bg-gray-50 rounded-md">
                      <div className="flex flex-wrap gap-4">
                        {FillterData[activeCategory].map((item: string) => (
                          <span
                            key={item}
                            className="flex gap-2 cursor-pointer hover:text-blue-500 items-center"
                          >
                            <Square className="w-4 h-4 text-gray-400" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="grid  sm:grid-cols-5 w-full ">
              {/* toggle for desktop fillter  */}
              <div className="hidden sm:block sm:col-span-1  lg:col-span-1 shadow-2xl  h-full py-3">
                <span className="flex flex-1 justify-between align-middle px-2">
                  Fillter
                  <SlidersHorizontal className="w-5 h-5" />
                </span>
                <Divider />
                <span className="flex flex-1 justify-between align-middle px-2">
                  Categories
                </span>
                <Divider />
                <Categories id={"Gender"} label="Gender" />
                <Divider />
                <Categories id={"Fabric"} label="Fabric" />
                <Divider />
                <Categories id={"Color"} label="Color" />
                <Divider />
                <Categories id={"Type"} label="Type" />
                <Divider />
                <Categories id={"Brand"} label="Brand" />
                <Divider />
                <Categories id={"Size"} label="Size" />
              </div>
              <div className="sm:col-span-4 flex flex-row flex-wrap justify-center py-10 gap-5">
                {product?.loading ? (
                  <>
                    {Array.from({ length: 8 }).map((_, i) => (
                      <ProductCardSkeleton key={i} />
                    ))}
                  </>
                ) : (
                  <>
                    {filteredProducts?.map((item: any) => {
                      const IMAGE_URL = item?.productImage?.url;

                      return (
                        <ProductCard
                          key={item.id}
                          title={item.name}
                          description={item.description}
                          price={item.price}
                          image={`${BASE_IMAGE_URL}${IMAGE_URL}`}
                          discountPercent={item.discountPercent}
                          hotDeal={item.hotDeal}
                          sponsered={item.sponsered}
                          onClick={() =>
                            handleProductDetailScreen(item.documentId)
                          }
                        />
                      );
                    })}
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
