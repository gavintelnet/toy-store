import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import cat1 from "@/assets/img_toys/cat1.webp";
import cat2 from "@/assets/img_toys/cat2.webp";
import cat3 from "@/assets/img_toys/cat3.webp";
import cat4 from "@/assets/img_toys/cat4.webp";
import cat5 from "@/assets/img_toys/cat5.webp";
import cat6 from "@/assets/img_toys/cat6.webp";
import cat7 from "@/assets/img_toys/cat7.webp";
import cat8 from "@/assets/img_toys/cat8.webp";

import Image from "next/image";
import Link from "next/link";
import { PathRouts } from "@/constants/pathRouter";

const cate = [
  { label: "Travel Treasures", img: cat1, path: "treasures" },
  { label: "Wooden Wonders", img: cat2, path: "wooden" },
  { label: "Pull Toys", img: cat3, path: "polls" },
  { label: "Squeaky Toys", img: cat4, path: "squeaky" },
  { label: "Melody Mates", img: cat5, path: "melody" },
];
const card_cate = [
  {
    label: "Wood toys for your kids",
    img: cat6,
    description: "Get 20% flate your first purchase",
  },
  {
    label: "Early black friday specials",
    img: cat7,
    description: "Big discount 50% off on all order",
  },
  {
    label: "The best thing for kids",
    img: cat8,
    description: "Special offer gift voucher",
  },
];
const Category = () => {
  return (
    <section className="category_home_container w-full-content component-gap">
      <h2>Shop by Category</h2>
      <div className="category_slider">
        <Carousel
          opts={{
            loop: true,
          }}
        >
          <CarouselContent>
            {cate?.map((el, index) => (
              <CarouselItem key={index} className="sm:basis-1/2 lg:basis-1/5">
                <Link
                  key={el?.label}
                  href={`${PathRouts.category}?category=${el?.path}&label=${el?.label}`}
                  className="slider_item"
                >
                  <div className="border_img">
                    <Image
                      src={el?.img}
                      alt={el?.label}
                      width={100}
                      height={100}
                      unoptimized
                    />
                  </div>
                  <p className="label">{el?.label}</p>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
      <div className="card_category">
        <Carousel
          opts={{
            loop: true,
          }}
        >
          <CarouselContent>
            {card_cate?.map((el, index) => (
              <CarouselItem
                key={index}
                className="sm:basis-1/2 lg:basis-1/3 card_item"
              >
                <article key={index}>
                  <Image
                    src={el?.img}
                    alt={el?.label}
                    width={100}
                    height={100}
                    unoptimized
                  />
                  <div className="content">
                    <h3>{el?.label}</h3>
                    <p> {el?.description}</p>
                    <Link className="btn_buy mt-1.5 " href={"#"}>
                      Shop now
                    </Link>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};
export default Category;
