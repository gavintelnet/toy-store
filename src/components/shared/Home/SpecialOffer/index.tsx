import Link from "next/link";
import CountdownTimer from "../../CountdownTimer";
import toy1 from "@/assets/list-toy-top/shop-1.webp";
import toy2 from "@/assets/list-toy-top/shop-2.webp";
import toy3 from "@/assets/list-toy-top/shop-3.webp";
import toy4 from "@/assets/list-toy-top/shop-4.webp";
import toy5 from "@/assets/list-toy-top/shop-5.webp";
import toy6 from "@/assets/list-toy-top/shop-6.webp";
import toy7 from "@/assets/list-toy-top/shop-16_ad88a432-4fde-4eb7-ba67-8f3be32218a3.webp";
import Image from "next/image";
import CardProduct from "../../CardProduct";

const list = [
  {
    id: 1,
    name: "Wooden Ponny",
    price: "Rs. 650.00",
    images: [
      { id: "1.1", img: toy1 },
      { id: "1.2", img: toy2 },
      { id: "1.3", img: toy3 },
    ],
    color: [
      { id: "1.1", codeColor: "white" },
      { id: "1.2", codeColor: "orange" },
      { id: "1.3", codeColor: "red" },
    ],
  },
  {
    id: 2,
    name: "Wooden Ponny",
    price: "Rs. 650.00",
    images: [
      { id: "2.1", img: toy4 },
      { id: "2.2", img: toy5 },
      { id: "2.3", img: toy6 },
    ],
    color: [
      { id: "2.1", codeColor: "white" },
      { id: "2.2", codeColor: "orange" },
      { id: "2.3", codeColor: "red" },
    ],
  },
  {
    id: 3,
    name: "Wooden Ponny",
    price: "Rs. 650.00",
    images: [
      { id: "3.1", img: toy1 },
      { id: "3.2", img: toy2 },
      { id: "3.3", img: toy3 },
    ],
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
  {
    id: 4,
    name: "Wooden Ponny",
    price: "Rs. 650.00",
    images: [
      { id: "3.1", img: toy1 },
      { id: "3.2", img: toy2 },
      { id: "3.3", img: toy3 },
    ],
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
  {
    id: 5,
    name: "Wooden Ponny",
    price: "Rs. 650.00",
    images: [
      { id: "3.1", img: toy1 },
      { id: "3.2", img: toy2 },
      { id: "3.3", img: toy3 },
    ],
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
  {
    id: 6,
    name: "Wooden Ponny",
    price: "Rs. 650.00",
    images: [
      { id: "3.1", img: toy1 },
      { id: "3.2", img: toy2 },
      { id: "3.3", img: toy3 },
    ],
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
];
export const SpecialOffer = () => {
  return (
    <div className="special_offer_container w-full-content component-gap">
      <div className="banner">
        <h2>Specail Offer</h2>
        <p className="slogan">
          Praesent tristique magna sit amet purus gravida quis blandit.
        </p>
        <Link
          href={"#"}
          className="btn_buy"
          style={{
            padding: "8px 25px",
            borderRadius: "12px",
          }}
        >
          Shop now
        </Link>
        <CountdownTimer targetDate="25/12/2026" />
      </div>
      <div className="top_pick">
        <div>
          <h3>Top Picks for Youngsters</h3>
          <p>Justo eget magna fermentum iaculis.</p>
        </div>
        <div className="list_top_pick">
          {list?.map((el: any) => (
            <CardProduct key={el?.id} inforProduct={el} />
          ))}
        </div>
      </div>
    </div>
  );
};
