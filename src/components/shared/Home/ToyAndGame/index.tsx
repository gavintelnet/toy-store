import Image from "next/image";
import React from "react";
import avt from "@/assets/toyandgame.webp";
import icon1 from "@/assets/icon/toyandgame1.avif";
import icon2 from "@/assets/icon/toyandgame2.png";
import icon3 from "@/assets/icon/toyandgame3.webp";

const content = [
  {
    id: 1,
    title: "Exclusive Toy Collections",
    slogan:
      "Enim diam vulputate ut pharetra. Adipiscing elit pellentesque habitant morbi tristique.",
    img: icon1,
  },
  {
    id: 2,
    title: "Extensive Toy Assortment",
    slogan:
      "Viverra maecenas accumsan lacus vel. Sed viverra ipsum nunc aliquet bibendum enim.",
    img: icon2,
  },
  {
    id: 3,
    title: "Complimentary Shipping",
    slogan:
      "Nibh praesent tristique magna sit amet.Lorem ipsum is simply dummy text printing typesetting industry.",
    img: icon3,
  },
];
const ToyAndGame = () => {
  return (
    <section className="w-full-content component-gap flex justify-center">
      <div className="toy_and_game_container">
        <div className="avt">
          <Image src={avt} alt="toy-and-game" />
        </div>
        <article className="content">
          <h1>The Unique Appeal Of Toy Time Toys & Games</h1>
          <div className="wrap_bottom">
            {content?.map((item: any) => (
              <div key={item?.id} className="slogan_icon">
                <div className="icon">
                  <Image src={item?.img} alt="icon" />
                </div>
                <div className="wrapper">
                  <h2>{item?.title}</h2>
                  <p>{item?.slogan}</p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
};

export default ToyAndGame;
