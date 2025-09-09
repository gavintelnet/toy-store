import { CollapsibleTrigger } from "@radix-ui/react-collapsible";
import React from "react";
import { BsArrowDownRightCircle, BsArrowUpRightCircle } from "react-icons/bs";
import { Collapsible, CollapsibleContent } from "../ui/collapsible";

type TypeCollapsibleCustom = {
  label: string | React.ReactNode;
  children: React.ReactNode;
};
const CustomCollapCard = ({ label, children }: TypeCollapsibleCustom) => {
  const [open, setOpen] = React.useState<boolean>(false);

  return (
    <Collapsible className="w-full custom_collap_card">
      <CollapsibleTrigger
        className="flex items-center justify-between min-w-60 w-full"
        onClick={() => setOpen(!open)}
      >
        <span className="text-2xl">{label}</span>
        <span>
          {open ? (
            <BsArrowUpRightCircle size={26} />
          ) : (
            <BsArrowDownRightCircle size={26} />
          )}
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-6 p-1">{children}</CollapsibleContent>
    </Collapsible>
  );
};

export default CustomCollapCard;
