import React from "react";
import blog1 from "@/assets/news/blog-1.webp";
import blog2 from "@/assets/news/blog-2.webp";
import blog3 from "@/assets/news/blog-3.webp";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";

const news = [
  {
    id: 1,
    img: blog1,
    author: "John Mathew",
    date: "11/12/2025",
    title: "Cherishing Your Kids Special Day With Their Ultimate Faves",
    decription:
      "Ac turpis egestas sed tempus urna et pharetra. Ultrices tincidunt arcu non sodales. Lacus vestibulum",
  },
  {
    id: 2,
    img: blog2,
    author: "John Mathew",
    date: "11/12/2025",
    title: "What Are the Best Toys for Child Development",
    decription:
      "Ac turpis egestas sed tempus urna et pharetra. Ultrices tincidunt arcu non sodales. Lacus vestibulum",
  },
  {
    id: 3,
    img: blog3,
    author: "John Mathew",
    date: "11/12/2025",
    title: "How Do Toys Impact a Child's Learning",
    decription:
      "Ac turpis egestas sed tempus urna et pharetra. Ultrices tincidunt arcu non sodales. Lacus vestibulum",
  },
  {
    id: 4,
    img: blog2,
    author: "John Mathew",
    date: "11/12/2025",
    title: "What Are the Best Toys for Child Development",
    decription:
      "Ac turpis egestas sed tempus urna et pharetra. Ultrices tincidunt arcu non sodales. Lacus vestibulum",
  },
];
const LatestNews = () => {
  return (
    <section className="latest_news_container w-full-content component-gap">
      <div className="title">
        <h1>Latest News</h1>
        <p>Erat velit scelerisque in dictum.</p>
      </div>
      <div className="slide_cotainer">
        <Carousel
          opts={{
            loop: true,
          }}
        >
          <CarouselContent>
            {news?.map((item: any) => (
              <CarouselItem
                key={item?.id}
                className="sm:basis-1/1 md:basis-1/3 lg:basis-1/3 pl-5"
              >
                <article className="wrap">
                  <Image src={item?.img} alt={item?.title} />
                  <div className="content">
                    <div className="author">
                      <p>{item?.author}</p>
                      <p>|</p>
                      <p>{item?.date}</p>
                    </div>
                    <div className="wrap_title_description">
                      <div>
                        <h1>{item?.title}</h1>
                        <p className="decription">{item?.decription}</p>
                      </div>
                      <div className="btn_buy">Read more</div>
                    </div>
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

export default LatestNews;
