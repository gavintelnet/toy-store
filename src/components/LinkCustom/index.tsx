"use client";
import { useRouter } from "next/navigation";
import React from "react";

interface Props {
  href: string;
  state?: Record<string, any>;
  children: React.ReactNode;
}
export const stateLinkName = "link-state";

const LinkCustom = ({ href, state, children }: Props) => {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (state) {
      sessionStorage.setItem(stateLinkName, JSON.stringify(state));
    }
    router.push(href);
  };

  return (
    <a href={href} onClick={handleClick}>
      {children}
    </a>
  );
};

export default LinkCustom;
