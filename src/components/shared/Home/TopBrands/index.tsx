import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import React from "react";
import logo1 from "@/assets/brands/logo-1.avif";
import logo2 from "@/assets/brands/logo-2.avif";
import logo3 from "@/assets/brands/logo-3.avif";
import logo4 from "@/assets/brands/logo-4.avif";
import logo5 from "@/assets/brands/logo-5.svg";

const top_brands = [
  {
    id: 1,
    logo: logo1,
    name: "toys",
  },
  {
    id: 2,
    logo: logo2,
    name: "toys",
  },
  {
    id: 3,
    logo: logo3,
    name: "toys",
  },
  {
    id: 4,
    logo: logo4,
    name: "toys",
  },
  {
    id: 5,
    logo: logo5,
    name: "toys",
  },
  {
    id: 6,
    logo: logo3,
    name: "toys",
  },
];
const TopBrands = () => {
  return (
    <div className="top_brands_container w-full-content component-gap">
      <div className="title">
        <h1>Top Brands</h1>
      </div>
      <div className="slide_cotainer">
        <Carousel
          opts={{
            loop: true,
          }}
        >
          <CarouselContent>
            {top_brands?.map((item: any) => (
              <CarouselItem
                key={item?.id}
                className="sm:basis-1/1 md:basis-1/5 lg:basis-1/5 pl-5"
              >
                <article className="wrap">
                  <Image src={item?.logo} alt={item?.name} />
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};
export default TopBrands;
