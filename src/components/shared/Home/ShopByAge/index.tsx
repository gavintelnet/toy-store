import age_bg from "@/assets/age_bg.webp";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";

const cate = [
  { id: 1, age: "0-12", typeAge: "months" },
  { id: 2, age: "1-2", typeAge: "years" },
  { id: 3, age: "3+", typeAge: "years" },
  { id: 4, age: "5+", typeAge: "years" },
  { id: 5, age: "10+", typeAge: "years" },
];
export const ShopByAge = () => {
  return (
    <div className="shop_by_age_container w-full-content component-gap">
      <h2>Shop by Age</h2>
      <div>
        <Carousel
          opts={{
            loop: true,
          }}
        >
          <CarouselContent className="list_age">
            {cate?.map((el, index) => (
              <CarouselItem key={index} className="sm:basis-1/2 lg:basis-1/5 ">
                <Link href={"#"} className="list_age_item">
                  <Image
                    src={age_bg}
                    alt="age"
                    width={100}
                    height={100}
                    unoptimized
                  />
                  <div className="age">
                    <p>{el?.age}</p>
                    <p>{el?.typeAge}</p>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};
