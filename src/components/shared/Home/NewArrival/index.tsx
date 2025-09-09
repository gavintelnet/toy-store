"use client";
import React from "react";
import teddy1 from "@/assets/img_toys/teddy1.webp";
import teddy2 from "@/assets/img_toys/teddy2.webp";
import teddy3 from "@/assets/img_toys/teddy3.webp";
import teddy4 from "@/assets/img_toys/teddy4.webp";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import CardProduct from "../../CardProduct";
import { Button } from "@/components/ui/button";
import Autoplay from "embla-carousel-autoplay";
// Dữ liệu sản phẩm
const toys = [
  {
    id: 1,
    images: [{ id: "1.1", img: teddy1 }],
    name: "White Bear",
    price: 500,
    discount: 20,
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
  {
    id: 2,
    images: [{ id: "2.1", img: teddy2 }],
    name: "Fox Plushie",
    price: 520,
    discount: 15,
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
  {
    id: 3,
    images: [{ id: "3.1", img: teddy3 }],
    name: "Penguin Plushie",
    price: 550,
    discount: 25,
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
  {
    id: 4,
    images: [{ id: "4.1", img: teddy4 }],
    name: "Rabbit Plushie",
    price: 580,
    discount: null,
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
  {
    id: 5,
    images: [{ id: "5.1", img: teddy2 }],
    name: "Rabbit Plushie",
    price: 580,
    discount: null,
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
  {
    id: 6,
    images: [{ id: "6.1", img: teddy3 }],
    name: "Rabbit Plushie",
    price: 580,
    discount: null,
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
  {
    id: 7,
    images: [{ id: "7.1", img: teddy1 }],
    name: "Fox Plushie",
    price: 520,
    discount: 15,
  },
  {
    id: 8,
    images: [{ id: "7.1", img: teddy4 }],
    name: "Fox Plushie",
    price: 520,
    discount: 15,
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
];
const NewArrival = () => {
  return (
    <section className="new_arrival_container w-full-content component-gap">
      <div className="title">
        <h1>New Arrivals</h1>
        <p>Cras dictum metus in uam vulpu commodo.</p>
      </div>
      <div className="slide_container">
        <Carousel
          opts={{
            align: "start", // hoặc "center" nếu muốn focus vào giữa
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 3000,
              stopOnInteraction: false,
            }),
          ]}
        >
          <CarouselContent>
            {toys?.map((item: any) => (
              <CarouselItem
                key={item?.id}
                className="sm:basis-1/1 md:basis-1/2 lg:basis-1/6"
              >
                <CardProduct inforProduct={item} key={item.id} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
      <div className="banner_discount_container">
        <div className="bg">
          <p>Greatest prices and deals save 20%off baby</p>
          <Button>Shop now</Button>
        </div>
      </div>
    </section>
  );
};

export default NewArrival;
