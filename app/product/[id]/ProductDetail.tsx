"use client";
import { BASE_IMAGE_URL, PLACEHOLDER_IMAGE } from "@/src/helpers/api/api";
import { getProducts, ProductProps } from "@/src/redux/slices/productSlice";
import { Flame, IndianRupee, Tag } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

interface ProductDetailProp {
  documentId: string;
}

interface OfferBoxProps {
  title: string;
  description: string;
}

function ProductDetail({ documentId }: ProductDetailProp) {
  const dispatch = useDispatch();
  const Product = useSelector((state: any) => state.product);

  const productDetail = Product?.items?.filter(
    (item: any) => item.documentId === documentId,
  );

  useEffect(() => {
    dispatch(getProducts());
  }, []);

  return (
    <div>
      {productDetail?.map((item: any) => {
        // const imageUrl = `${BASE_IMAGE_URL}${item.productImage?.url}`;
        const imageUrl = `${BASE_IMAGE_URL}${item.productImage?.url}`;
        return (
          <Products
            key={item.id}
            id={item.id}
            name={item.name}
            imageUrl={imageUrl || `${PLACEHOLDER_IMAGE}`}
            price={item.price}
            description={item.description}
            discountPercent={item.discountPercent}
            hotDeal={item.hotDeal}
            sponsered={item.sponsered}
            productImage={item.productImage}
            highlights={item.highlights}
            availableOffers={item.availableOffers}
            color={item.color}
          />
        );
      })}
    </div>
  );
}

export default ProductDetail;

const Products = ({
  name,
  imageUrl,
  price,
  description,
  hotDeal,
  sponsered,
  discountPercent,
  color,
  highlights,
  availableOffers,
}: ProductProps) => {
  const hasOffers = availableOffers?.some(
    (offer: any) =>
      offer.bankOffer ||
      offer.offerText ||
      offer.specialPrice ||
      offer.partnerOffer,
  );
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 p-5 gap-3">
      {/* <div className="w-4/5 sm:w-auto sm:h-auto md:h-10/12 mb-3 overflow-hidden flex items-center justify-center mx-auto shadow-2xl shadow-green-300/35">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover p-5"
        />
      </div> */}
      <div className="w-full h-96 flex items-center justify-center bg-white shadow-lg rounded-lg overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-contain p-6"
        />
      </div>

      <div className="md:col-span-2 ">
        <p className="text-xl font-semibold text-black">{name}</p>
        <p className="text-lg font-light">{description}</p>
        <p className="text-sm my-1 text-green-600">Special Price</p>
        <div className="flex flex-row items-baseline gap-3 my-1">
          <span className="text-2xl flex flex-row items-center">
            <IndianRupee className="w-5 h-5" /> {price}
          </span>
          <span className="flex flex-row items-center text-gray-400">
            {discountPercent}% Off
          </span>
        </div>
        {hotDeal && (
          <>
            <div className="w-full h-[0.01rem] bg-gray-300 my-1" />
            <p className="flex flex-row items-center justify-center py-0.5 border border-gray-100 w-[20%] rounded-3xl bg-amber-900/20">
              <Flame className="text-red-900 w-4 h-4 fill-amber-900/30" />
              Hot Deal
            </p>
          </>
        )}
        {sponsered && <p>Sponsered</p>}

        {color?.length > 0 && (
          <>
            <div className="flex items-center gap-2">
              <h4>Colors:</h4>
              {color?.map((c: any) => (
                <div
                  key={c.id}
                  className="w-8 h-8 rounded-full my-1"
                  style={{ backgroundColor: c.color }}
                />
              ))}
            </div>
            <div className="w-full h-[0.01rem] bg-gray-300 my-1" />
          </>
        )}

        {highlights.length > 0 && (
          <>
            <div className="flex flex-col gap-1 my-1">
              <p className="text-sm font-semibold font-sans text-gray-900">
                Highlights
              </p>

              <ul className="list-disc list-inside text-sm my-1 text-gray-700 space-y-1">
                {highlights?.map((h: any) => (
                  <li key={h.id}>{h.highlights}</li>
                ))}
              </ul>
            </div>

            <div className="w-full h-[0.01rem] bg-gray-300 my-1" />
          </>
        )}

        {hasOffers && (
          <div className="flex flex-col gap-2 my-1">
            <p className="text-sm font-semibold text-black">Available Offers</p>

            <div className="flex flex-col gap-2">
              {availableOffers.map((offer: any) => (
                <div key={offer.id} className="flex flex-col gap-2">
                  {offer.bankOffer !== null && (
                    <OfferBox
                      title="Bank Offer"
                      description={offer.bankOffer}
                    />
                  )}

                  {offer.offerText !== null && (
                    <OfferBox title="Offer" description={offer.offerText} />
                  )}

                  {offer.partnerOffer !== null && (
                    <OfferBox
                      title="Partner Offer"
                      description={offer.partnerOffer}
                    />
                  )}

                  {offer.specialPrice !== null && (
                    <OfferBox
                      title="Special Price"
                      description={offer.specialPrice}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const OfferBox = ({ title, description }: OfferBoxProps) => {
  return (
    <>
      <div className="flex items-start gap-2 px-3 py-1.5 border border-green-200 bg-green-50 rounded-md text-sm">
        <span className="text-green-600 font-semibold flex flex-row gap-1 items-center w-28">
          <Tag className="w-4 h-4" />
          {title}
        </span>
        <p className="text-gray-700">{description}</p>
      </div>
    </>
  );
};
