import CheckboxCustom from "@/components/ui/checkbox";
import CollapsibleCustom from "@/components/ui/collapsible";

const listColor = [
  { id: "1", color: "#0000FF" },
  { id: "2", color: "#8B1A1A" },
  { id: "3", color: "#808080" },
  { id: "4", color: "#FFA500" },
  { id: "5", color: "#FFC0CB" },
  { id: "6", color: "#FFFFF" },
  { id: "7", color: "#FC0CBB" },
];
const materialOptions = [
  { value: "cotton", label: "Cotton (5)" },
  { value: "crochet", label: "Crochet (1)" },
  { value: "foam", label: "Foam (1)" },
  { value: "fur", label: "Fur (2)" },
  { value: "microfiber", label: "Microfiber (1)" },
  { value: "pellets", label: "Pellets (1)" },
  { value: "plush", label: "Plush (3)" },
  { value: "polyester", label: "Polyester (2)" },
  { value: "satin", label: "Satin (1)" },
  { value: "synthetic_fur", label: "Synthetic fur (1)" },
];

export const Filter = () => {
  return (
    <div className="filter_category_container">
      <div className="filter_collap">
        <CollapsibleCustom label="Availability">
          <CheckboxCustom
            options={[
              { value: "1", label: "In stock" },
              { value: "2", label: "Out of stock" },
            ]}
          />
        </CollapsibleCustom>
        <CollapsibleCustom label="Price">
          <div>ssss</div>
        </CollapsibleCustom>
        <CollapsibleCustom label="Color">
          <div className="flex flex-wrap items-center gap-3 max-w-[250px]">
            {listColor?.map((el: any) => (
              <div
                key={el.id}
                className="color_item basis-[12%]"
                style={{
                  backgroundColor: el.color || "#e5e5e5",
                }}
              ></div>
            ))}
          </div>
        </CollapsibleCustom>
        <CollapsibleCustom label="Material">
          <CheckboxCustom options={materialOptions} />
        </CollapsibleCustom>
      </div>
    </div>
  );
};
