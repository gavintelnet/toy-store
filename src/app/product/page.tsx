"use client";

import toy1 from "@/assets/list-toy-top/shop-1.webp";
import toy2 from "@/assets/list-toy-top/shop-2.webp";
import toy3 from "@/assets/list-toy-top/shop-3.webp";
import CustomCollapCard from "@/components/CustomCollap";
import { stateLinkName } from "@/components/LinkCustom";
import LabelPage from "@/components/shared/LabelPage";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import { TooltipCustom } from "@/components/ui/tooltip";
import { FormatPrice } from "@/utils/formatPrice";
import { reviewsConvert } from "@/utils/ui/reviewsConvert";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React from "react";
import { FaRegHeart } from "react-icons/fa";
const inforProduct = {
  id: 1,
  name: "Wooden Ponny",
  description:
    "Nunc vehicula quam semper odio varius tincidunt. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posue.",
  reviews: 4,
  price: 650,
  images: [
    { id: "1.1", img: toy1 },
    { id: "1.2", img: toy2 },
    { id: "1.3", img: toy3 },
    { id: "1.4", img: toy3 },
    { id: "1.5", img: toy2 },
    { id: "1.6", img: toy1 },
  ],
  color: [
    { id: "1.1.1", codeColor: "white" },
    { id: "1.1.2", codeColor: "orange" },
    { id: "1.1.3", codeColor: "red" },
  ],
  otherElement: [
    {
      id: "123",
      name: "Material",
      elementItem: [
        { id: "1.1.4", typeElement: "Cotton" },
        { id: "1.1.5", typeElement: "Polyester" },
        { id: "1.1.6", typeElement: "Pur" },
      ],
    },
    {
      id: "456",
      name: "Weight",
      elementItem: [
        { id: "1.1.7", typeElement: "1KG" },
        { id: "1.1.8", typeElement: "2KG" },
        { id: "1.1.9", typeElement: "4Kg" },
      ],
    },
  ],

  discount: 15,
};

const about = [
  {
    id: "1111",
    label: "Decription",
    content:
      "Add a grin to your child's face by giving them a delightful toy. A great variety of unique toys are available at affordable prices. You're probably always enamoured of this exquisite toy.  Overview :Everyone's childhood is irrevocably entwined with toys. Children will learn to form bonds with one another and create treasured memories of their infancy while playing with the toys. Toys can be instructive in a variety of ways and are good for a child's physical, mental, social, and emotional growth.Features of the toy :Well crafted using the greatest materials, workmanship, and sewing finishing. The outside fabrics and filling were carefully picked and stitched and don't harm the little one. Toys are lightweight and fluffy. Quality products and packaging are assured with these toys. Keeps your infant happy and engaged for several hours.Benefits to children :Babies love to feel and touch different textures, so toys might be the ideal mix for fostering the development of sensory abilities. Kids find toys amusing and enjoyable, which eventually brings them delight. Toys are a great method to learn about new things since even at such an early age, they start to understand the various colors, textures, and sizes of the environment around them. The kids' social skills can be strengthened using this as a base. So give your child these adorably lovely gifts and enhance their collection with joy!",
  },
  {
    id: "2222",
    label: "Material & Care",
    content:
      "Add a grin to your child's face by giving them a delightful toy. A great variety of unique toys are available at affordable prices. You're probably always enamoured of this exquisite toy.  Overview :Everyone's childhood is irrevocably entwined with toys. Children will learn to form bonds with one another and create treasured memories of their infancy while playing with the toys. Toys can be instructive in a variety of ways and are good for a child's physical, mental, social, and emotional growth.Features of the toy :Well crafted using the greatest materials, workmanship, and sewing finishing. The outside fabrics and filling were carefully picked and stitched and don't harm the little one. Toys are lightweight and fluffy. Quality products and packaging are assured with these toys. Keeps your infant happy and engaged for several hours.Benefits to children :Babies love to feel and touch different textures, so toys might be the ideal mix for fostering the development of sensory abilities. Kids find toys amusing and enjoyable, which eventually brings them delight. Toys are a great method to learn about new things since even at such an early age, they start to understand the various colors, textures, and sizes of the environment around them. The kids' social skills can be strengthened using this as a base. So give your child these adorably lovely gifts and enhance their collection with joy!",
  },
];
const Product = () => {
  //! define
  const searchParams = useSearchParams();
  const state = sessionStorage.getItem(stateLinkName);
  const labelPage = searchParams.get("name");

  //! useState
  const [selectedItem, setSelectedItem] = React.useState<any>({
    id: inforProduct?.images[0]?.id,
    img: inforProduct?.images[0]?.img,
  });
  const [colorSelected, setColorSelected] = React.useState<{
    id: string;
    codeColor: string;
  }>(inforProduct?.color[0]);

  const [quantity, setQuantity] = React.useState<number>(1);
  //! handle

  //! useEffect
  return (
    <section className="detail_product_container  component-gap">
      <LabelPage labelPage={labelPage || ""} />
      <div className="detail_wrap">
        <div className="img_product_wrap">
          <div className="slide_container">
            <Carousel
              orientation="vertical"
              opts={{
                align: "start", // hoặc "center" nếu muốn focus vào giữa
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 4000,
                  stopOnInteraction: false,
                }),
              ]}
            >
              <CarouselContent className="slide_content">
                {inforProduct?.images?.map((el, index) => (
                  <CarouselItem
                    key={el?.id}
                    className="flex justify-center items-center slide_item"
                    onClick={() => {
                      setSelectedItem({
                        id: el?.id,
                        img: el.img,
                      });
                    }}
                  >
                    <Image
                      src={el?.img}
                      alt={inforProduct?.name}
                      width={100}
                      height={100}
                      unoptimized
                      style={{
                        border: ` ${
                          selectedItem?.id === el?.id
                            ? "1px dashed var(--color-text-slogan-silver)"
                            : "none"
                        }`,
                      }}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              {/* <CarouselPrevious />
            <CarouselNext /> */}
            </Carousel>
          </div>
          <Image
            className="img_main"
            src={selectedItem?.img}
            alt={inforProduct?.name}
          />
        </div>
        <article className="infor_product">
          <p className="name">{inforProduct?.name}</p>
          <p className="description">{inforProduct?.description}</p>
          <div className="reviews">{reviewsConvert(inforProduct?.reviews)}</div>
          <p className="price">
            {FormatPrice(inforProduct?.price, inforProduct?.discount)}
          </p>
          <div className="color">
            <div className="color_name">
              <span>Color: </span>
              <span>{colorSelected?.codeColor}</span>
            </div>
            <div className="color_list">
              {inforProduct?.color?.map((el: any) => (
                <div key={el?.id}>
                  <TooltipCustom content={el?.codeColor} key={el?.id}>
                    <div
                      className="color_item"
                      style={{
                        backgroundColor: el?.codeColor,
                        border: `${
                          colorSelected?.id === el?.id ? "1px solid black" : ""
                        }`,
                        width: `${
                          colorSelected?.id === el?.id ? "30px" : "20px"
                        }`,
                        height: `${
                          colorSelected?.id === el?.id ? "30px" : "20px"
                        }`,
                      }}
                      onClick={() => setColorSelected(el)}
                    ></div>
                  </TooltipCustom>
                </div>
              ))}
            </div>
          </div>
          <div className="other_element">
            {inforProduct?.otherElement?.map((item: any) => (
              <div key={item.id} className="element_list">
                <p className="label">{item.name}:</p>
                <div className="element_item">
                  {item.elementItem.map((el: any) => (
                    <div key={el.id} className="type_element">
                      {el.typeElement}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="group_btn">
            <div className="add_to_cart">
              <div className="quantity">
                <Button
                  className="decrease"
                  onClick={() => setQuantity(quantity - 1)}
                  disabled={quantity < 2}
                >
                  -
                </Button>
                <Input value={quantity} />
                <Button
                  className="increase"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
              <div className="btn btn_pc">Add to cart</div>
              <div className="wishlist">
                <FaRegHeart />
              </div>
            </div>
            <div className="btn btn_mobile">Add to cart</div>
            <div className="buy_now">Buy it now</div>
          </div>
          <div className="flex flex-col gap-4">
            {about.map((el: any) => (
              <CustomCollapCard label={el.label} key={el.id}>
                <p>{el.content}</p>
              </CustomCollapCard>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
};

export default Product;
