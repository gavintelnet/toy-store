"use client";

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import React from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export function Collapsible({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

export function CollapsibleTrigger({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) {
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      data-slot="collapsible-trigger"
      {...props}
    />
  );
}

export function CollapsibleContent({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      {...props}
    />
  );
}
type TypeCollapsibleCustom = {
  label: string | React.ReactNode;
  children: React.ReactNode;
};
const CollapsibleCustom = ({ label, children }: TypeCollapsibleCustom) => {
  const [open, setOpen] = React.useState<boolean>(false);
  return (
    <Collapsible className="w-full">
      <CollapsibleTrigger
        className="flex items-center justify-between min-w-60 w-full"
        onClick={() => setOpen(!open)}
      >
        <span className="text-2xl">{label}</span>
        <span>{open ? <FaChevronUp /> : <FaChevronDown />}</span>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-6 p-1">{children}</CollapsibleContent>
    </Collapsible>
  );
};
export default CollapsibleCustom;
