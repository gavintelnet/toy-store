"use client";
import LinkCustom from "@/components/LinkCustom";
import { TooltipCustom } from "@/components/ui/tooltip";
import { FormatPrice } from "@/utils/formatPrice";
import Image from "next/image";
import React from "react";
import { CiHeart } from "react-icons/ci";
import { PiArrowsLeftRight, PiShoppingCart } from "react-icons/pi";
import "./cardproduct.scss";

interface ICardProduct {
  key?: any;
  inforProduct: any;
}

const CardProduct = (props: ICardProduct) => {
  const { inforProduct, key } = props;
  return (
    <LinkCustom
      href={`/product?name=${inforProduct?.name}`}
      state={{ id: inforProduct?.id }}
    >
      <section className="toy_item" key={key}>
        <div className="toy_image">
          {inforProduct?.discount && (
            <div className="discount">{inforProduct?.discount}%</div>
          )}

          <div className="utils">
            <TooltipCustom content={"Wishlist"}>
              <div className="util_item">
                <CiHeart />
              </div>
            </TooltipCustom>
            <TooltipCustom content={"Compare"}>
              <div className="util_item">
                <PiArrowsLeftRight />
              </div>
            </TooltipCustom>

            <TooltipCustom content={"Add to cart"}>
              <div className="util_item">
                <PiShoppingCart />
              </div>
            </TooltipCustom>
          </div>
          <Image
            src={inforProduct?.images[0]?.img}
            alt={inforProduct?.name}
            width={100}
            height={100}
            unoptimized
          />
        </div>
        <article className="info_wrap">
          <h4>{inforProduct?.name}</h4>
          <div className="price">
            <span>
              {FormatPrice(inforProduct?.price, inforProduct?.discount)}
            </span>
            {inforProduct?.discount && (
              <span className="origanal_price">{inforProduct?.price}</span>
            )}
          </div>
          {inforProduct?.color ? (
            <div className="color_list">
              {inforProduct?.color?.map((item: any, index: number) => (
                <div
                  key={item?.id || index}
                  className="color_item"
                  style={{
                    backgroundColor: `${item?.codeColor}`,
                  }}
                ></div>
              ))}
            </div>
          ) : (
            <div className="color_list">
              <div
                className="color_item"
                style={{
                  backgroundColor: `#fff`,
                }}
              ></div>
            </div>
          )}
        </article>
      </section>
    </LinkCustom>
  );
};
export default CardProduct;
