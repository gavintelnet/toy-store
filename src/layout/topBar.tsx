import { IoMailOutline } from "react-icons/io5";
import { FiFacebook } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { LuPhone } from "react-icons/lu";

const infor = {
  email: "toytime@toytime.com",
  phoneNumer: "+000-123-456789",
  promote: {
    welcome: "Welcome to our store",
    discount: "Giảm 40% các mặt hàng khi sử dụng mã: TOY-TIME",
  },
};
const TopBar = () => {
  return (
    <section className="top_bar_container w-full-content">
      <div className="top_bar_left">
        <div>
          <IoMailOutline />
          <p>{infor?.email}</p>
        </div>
        <div>
          <LuPhone />
          <p>{infor?.phoneNumer}</p>
        </div>
      </div>
      <div className="top_bar_center"></div>
      <div className="top_bar_right">
        <FiFacebook />
        <FaInstagram />
      </div>
    </section>
  );
};

export default TopBar;
