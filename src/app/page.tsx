"use client";

import { useState } from "react";
import { Header } from "@/components/HEADER/NAVBAR/navbar";
import MobileNavbar from "@/components/HEADER/MOBILE/mobile-navbar";
import Hero from "@/components/HOVER/hover-cta";
import Wireframe from "@/components/LOGO/gambar";
import {
  NavbarPage,
  NavbarShell,
  HeroCol,
  MainCol,
  MainContent,
  MobileShell,
} from "../components/HEADER/NAVBAR/styled-navbar";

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
