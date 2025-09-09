import CardProduct from "@/components/shared/CardProduct";
import SelectCustom from "@/components/ui/select";
import { listToys } from "@/constants/fakedata";
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "best-selling", label: "Best selling" },
  { value: "alpha-asc", label: "Alphabetically, A-Z" },
  { value: "alpha-desc", label: "Alphabetically, Z-A" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "date-asc", label: "Date, old to new" },
  { value: "date-desc", label: "Date, new to old" },
];

export const ListToy = () => {
  return (
    <div className="list_toy_category_container">
      <div className="header">
        <p>Showing 1-5 of 5 products</p>
        <div></div>
        <div className="filter_selection">
          <SelectCustom
            options={sortOptions}
            labelValueDefault={"Sort By:"}
            placeholder="Sort By: "
          />
        </div>
      </div>
      <div className="list_wrap">
        {listToys?.map((el: any) => (
          <CardProduct key={el?.id} inforProduct={el} />
        ))}
      </div>
    </div>
  );
};
