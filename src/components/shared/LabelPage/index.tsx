import Image from "next/image";
import banner from "@/assets/caetegory_page_banner.png";

const LabelPage = ({ labelPage }: { labelPage: string }) => {
  return (
    <div className="banner_page_header">
      <Image src={banner} alt="collection-toy" />
      <h1>{labelPage}</h1>
    </div>
  );
};
export default LabelPage;
