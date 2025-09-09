import LinkCustom from "@/components/LinkCustom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="not_found_page">
      <p className="text_404">404</p>
      <p className="decription">The Page you're looking for can't found</p>
      <LinkCustom href="/">
        <Button>Back To Home</Button>
      </LinkCustom>
    </div>
  );
};
export default NotFound;
