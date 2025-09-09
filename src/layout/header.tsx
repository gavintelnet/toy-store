"use client";
import logo from "@/assets/Logo.webp";
import { MenuHeader } from "@/components/shared/Home/MenuHeader";
import DrawerCustom from "@/components/ui/drawer";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Image from "next/image";
import React from "react";
import { BsSearch, BsHeart, BsBag } from "react-icons/bs";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";

type Props = {};
const languages = [
  { title: "English", locale: "en" },
  { title: "Vietnamese", locale: "vn" },
];

const Header = (props: Props) => {
  const [locale, setLocale] = React.useState<string>(languages[0].title);
  const [openMenu, setOpenMenu] = React.useState<boolean>(false);

  return (
    <header className="w-full bg-white shadow header_container w-full-content flex items-center justify-between ">
      <div className="burger_menu" onClick={() => setOpenMenu(true)}>
        <DrawerCustom
          open={<RxHamburgerMenu size={29} />}
          onClose={() => {
            setOpenMenu(!openMenu);
          }}
          title="Menu"
        >
          <div>dfdfdf</div>
        </DrawerCustom>
      </div>
      {/* Logo */}
      <Image
        src={logo}
        alt="logo-toy-time"
        width={120}
        height={120}
        unoptimized
      />
      {/* Navigation menu */}
      <div className="menu_deskop">
        <MenuHeader />
      </div>
      {/* Search & Profile */}
      <div className="header_right">
        <BsSearch />
        <BsHeart />
        <BsBag />
        <div className="menu_languges">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>{locale}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  {languages.map((item: any) => (
                    <NavigationMenuLink
                      key={item?.locale}
                      className="cursor-pointer"
                    >
                      {item?.title}
                    </NavigationMenuLink>
                  ))}
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;
