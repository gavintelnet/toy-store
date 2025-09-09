import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Link from "next/link";

const menuItems = [
  { label: "Home", href: "/examples/dashboard" },
  {
    label: "Shop",
    href: "/examples/dashboard",
    menu: [
      {
        title: "Stuffed Animals",
        items: [
          { label: "Baby Owl", href: "/stuffed-animals/baby-owl" },
          { label: "Baby Rabbit", href: "/stuffed-animals/baby-rabbit" },
          { label: "Cuddly Monkey", href: "/stuffed-animals/cuddly-monkey" },
          { label: "Deer Doll", href: "/stuffed-animals/deer-doll" },
        ],
      },
      {
        title: "Fantasy Animals",
        items: [
          { label: "Giraffe Toy", href: "/fantasy-animals/giraffe-toy" },
          {
            label: "Lovely Dog Stuffed",
            href: "/fantasy-animals/lovely-dog-stuffed",
          },
          { label: "Mini Tigger", href: "/fantasy-animals/mini-tigger" },
          { label: "Piggy Bank", href: "/fantasy-animals/piggy-bank" },
        ],
      },
      {
        title: "Teddies",
        items: [
          { label: "Bear Soft Toy", href: "/teddies/bear-soft-toy" },
          { label: "Brown Teddy", href: "/teddies/brown-teddy" },
          { label: "Snow Man", href: "/teddies/snow-man" },
          { label: "Alphabet Train", href: "/teddies/alphabet-train" },
        ],
      },
      {
        title: "Soft Dolls",
        items: [
          { label: "Baby Doll", href: "/soft-dolls/baby-doll" },
          { label: "Plush Pal Doll", href: "/soft-dolls/plush-pal-doll" },
          { label: "Stuffed Boy Doll", href: "/soft-dolls/stuffed-boy-doll" },
          { label: "Wooden Pony", href: "/soft-dolls/wooden-pony" },
        ],
      },
    ],
  },
  { label: "Blog", href: "/examples/dashboard" },
  { label: "Contact", href: "/examples/dashboard" },
  { label: "Page", href: "/examples/dashboard" },
];
export const MenuHeader = () => {
  return (
    <NavigationMenu className="nav_header_container">
      <NavigationMenuList>
        {menuItems.map((el: any, index: number) => (
          <NavigationMenuItem key={index}>
            {el?.menu && el?.menu?.length > 0 ? (
              <>
                <NavigationMenuTrigger>{el?.label}</NavigationMenuTrigger>
                <NavigationMenuContent className="nav_list_container">
                  <ul className="nav_list">
                    {el?.menu.map((item: any) => (
                      <li key={item?.title} className="nav_child">
                        <p>{item?.title}</p>
                        {item?.items?.map((elChild: any) => (
                          <Link
                            key={elChild.href}
                            href={elChild.href}
                            className="link_nav"
                          >
                            {elChild?.label}
                          </Link>
                        ))}
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink>{el?.label}</NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
};
