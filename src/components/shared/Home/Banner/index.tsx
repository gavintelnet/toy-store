import banner from "@/assets/banner.webp";
import toy3 from "@/assets/list-toy-top/shop-3.webp";
import Image from "next/image";
import CardProduct from "../../CardProduct";

const list = [
  {
    id: 1,
    name: "Wooden Ponny",
    price: "Rs. 650.00",
    images: [{ id: "3.3", img: toy3 }],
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
    images: [{ id: "3.3", img: toy3 }],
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
    images: [{ id: "3.3", img: toy3 }],
    color: [
      { id: "3.1", codeColor: "white" },
      { id: "3.2", codeColor: "orange" },
      { id: "3.3", codeColor: "red" },
    ],
  },
];
const BannerHome = () => {
  return (
    <section className="banner_home_container w-full-content component-gap">
      <Image src={banner} alt="toy-time" />
      {list.map((item: any) => (
        <div key={item?.id} className="dot_infor">
          <div className="dot"></div>
          <div className="infor">
            <CardProduct inforProduct={item} key={item?.id} />
          </div>
        </div>
      ))}
    </section>
  );
};
export default BannerHome;
