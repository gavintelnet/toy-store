"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
// Import ảnh
import teddy1 from "@/assets/img_toys/teddy1.webp";
import teddy2 from "@/assets/img_toys/teddy2.webp";
import teddy3 from "@/assets/img_toys/teddy3.webp";
import teddy4 from "@/assets/img_toys/teddy4.webp";
import Image from "next/image";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";

// Dữ liệu sản phẩm
const toys = [
  { id: 1, src: teddy1, name: "White Bear", price: "500", discount: 20 },
  { id: 2, src: teddy2, name: "Fox Plushie", price: "520", discount: 15 },
  {
    id: 3,
    src: teddy3,
    name: "Penguin Plushie",
    price: "550",
    discount: 25,
  },
  { id: 4, src: teddy4, name: "Rabbit Plushie", price: "580", discount: 30 },
];

const SliderPromotion = () => {
  return (
    <div className="slider_promotion">
      <Carousel
        className="slider_container"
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
        <CarouselContent>
          {toys.map((el, index) => (
            <CarouselItem key={el?.id} className="list_toys sm:basis-1/1">
              <div className="infor">
                <p>SEASONAL SALE - UP TO {el?.discount}% OFF</p>
                <p>{el?.name}</p>
                <p className="price">Price from: {el?.price}</p>
                <Link className="btn_buy" href={"#"}>
                  Shop now
                </Link>
              </div>
              <Image
                src={el?.src}
                alt={el?.name}
                width={100}
                height={100}
                unoptimized
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default SliderPromotion;
