import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FiPhone, FiMail } from "react-icons/fi";
import { MdOutlineLocationOn } from "react-icons/md";

const menu_legal = [
  { id: "1", label: "Faq" },
  { id: "2", label: "Retailers" },
  { id: "3", label: "Privacy Policy" },
  { id: "4", label: "Cookies" },
  { id: "5", label: "Terms of use" },
];
const menu_services = [
  { id: "1", label: "Contact" },
  { id: "2", label: "Careers" },
  { id: "3", label: "24/7 Support" },
  { id: "4", label: "News" },
  { id: "5", label: "Delivery Info" },
];
const infor_business = {
  address: "No: 58 A, East Madison Street, Baltimore, MD, USA 4508",
  email: "info@example.com",
  phoneNumber: "+000-123-456-789",
};
const Footer = () => {
  return (
    <footer className="footer_container text-center w-full-content">
      <div className="wrapper">
        <div className="contact">
          <h1>Get in touch with us</h1>
          <div className="input_contact">
            <Input type="email" placeholder="Enter your email here" />
            <Button>Subcribe</Button>
          </div>
        </div>
        <div className="infor_us">
          <div className="legal">
            <h2>Legal</h2>
            <div>
              {menu_legal.map((el: any) => (
                <p key={el?.id}>{el?.label}</p>
              ))}
            </div>
          </div>
          <div className="service">
            <h2>Services</h2>
            <div>
              {menu_services.map((el: any) => (
                <p key={el?.id}>{el?.label}</p>
              ))}
            </div>
          </div>
          <div className="contact_us">
            <h2>Contact US</h2>
            <div className="container">
              <div className="address_wrap">
                <MdOutlineLocationOn />
                <span>{infor_business?.address}</span>
              </div>
              <div className="address_wrap">
                <FiMail />
                <span>{infor_business?.email}</span>
              </div>
              <div className="address_wrap">
                <FiPhone />
                <span>{infor_business?.phoneNumber}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
