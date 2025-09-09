"use client";

import { useSearchParams } from "next/navigation";
import React from "react";
import Image from "next/image";
import banner from "@/assets/caetegory_page_banner.png";
import { Filter } from "./components/Filter";
import { ListToy } from "./components/ListToy";
import LabelPage from "@/components/shared/LabelPage";

const CategoryPage = () => {
  //! define
  const searchParams = useSearchParams();
  const targetCategory = searchParams.get("category");
  const labelPage = searchParams.get("label");

  //! useState

  //! handle

  //! useEffect

  return (
    <div className="category_page_container w-full-content component-gap">
      <LabelPage labelPage={labelPage || ""} />
      <div className="wrap component-gap">
        <Filter />
        <ListToy />
      </div>
    </div>
  );
};

export default CategoryPage;
