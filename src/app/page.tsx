"use client";
import BannerHome from "@/components/shared/Home/Banner";
import Category from "@/components/shared/Home/Category";
import LatestNews from "@/components/shared/Home/LatestNews";
import NewArrival from "@/components/shared/Home/NewArrival";
import { ShopByAge } from "@/components/shared/Home/ShopByAge";
import SlderPromotion from "@/components/shared/Home/SlderPromotion";
import { SpecialOffer } from "@/components/shared/Home/SpecialOffer";
import TopBrands from "@/components/shared/Home/TopBrands";
import ToyAndGame from "@/components/shared/Home/ToyAndGame";

export default function Home() {
  return (
    <div>
      <SlderPromotion />
      <Category />
      <ShopByAge />
      <SpecialOffer />
      <BannerHome />
      <ToyAndGame />
      <NewArrival />
      <LatestNews />
      <TopBrands />
    </div>
  );
}
