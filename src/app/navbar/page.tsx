"use client";

import { useState } from "react";
import { Header } from "@/components/header/navbar/navbar";
import MobileNavbar from "@/components/header/mobile/mobile-navbar";
import Hero from "@/components/hover/hover-cta";
import Wireframe from "@/components/logo/logo";
import {
  NavbarPage,
  NavbarShell,
  HeroCol,
  MainCol,
  MainContent,
  MobileShell,
} from "./styled-navbar-page";

export default function Home() {
  const [activeMenu, setActiveMenu] = useState("Projects");
  const [hoverMenu, setHoverMenu] = useState<string | null>(null);
  const [forcedView] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const params = new URLSearchParams(window.location.search);
    return params.get("view");
  });

  const currentView = forcedView ?? hoverMenu ?? activeMenu;

  return (
    <NavbarPage>
      <NavbarShell>
        <HeroCol>
          <Hero integrated view={currentView} />
        </HeroCol>

        <MainCol>
          <Header
            activeMenu={activeMenu}
            onMenuSelect={setActiveMenu}
            onMenuHover={setHoverMenu}
          />
          <MainContent>
            <Wireframe view={currentView} />
          </MainContent>
        </MainCol>
      </NavbarShell>

      <MobileShell>
        <MobileNavbar />
      </MobileShell>
    </NavbarPage>
  );
}
