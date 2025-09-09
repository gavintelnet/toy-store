import { CiStar } from "react-icons/ci";
import { FaStar } from "react-icons/fa6";
export const reviewsConvert = (reviews: number) => {
  return (
    <div className="star_reviews">
      {Array.from({ length: 5 }).map((_, index) => (
        <FaStar
          key={index}
          className={index < reviews ? "filled" : "not-filled"}
        />
      ))}
    </div>
  );
};
