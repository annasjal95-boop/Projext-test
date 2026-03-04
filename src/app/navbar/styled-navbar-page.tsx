"use client";
import styled from "styled-components";

export const NavbarPage = styled.main({
  minHeight: "100vh",
  background: "url('/bg-blur.png') center/cover no-repeat, #121212",
  backgroundBlendMode: "color-burn, normal",
  padding: 0,
  boxSizing: "border-box",
  overflowX: "hidden",
});

export const NavbarShell = styled.div({
  width: "min(1440px, 100%)",
  margin: "0 auto",
  display: "flex",
  alignItems: "stretch",
  gap: 0,
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: "70px",
    left: 0,
    right: 0,
    borderTop: "1.38px dashed rgba(86, 86, 86, 0.9)",
    pointerEvents: "none",
    zIndex: 6,
  },

  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    bottom: 0,
    left: "398px",
    borderLeft: "1.38px dashed rgba(86, 86, 86, 0.9)",
    pointerEvents: "none",
    zIndex: 6,
  },

  "@media (max-width: 1200px)": {
    display: "none",
  },
});

export const HeroCol = styled.div({
  width: "398px",
  flex: "0 0 398px",
  display: "flex",
  background: "url('/bg-blur.png') center/cover no-repeat, #2b2b2b",
  backgroundBlendMode: "color-burn, normal",

  "@media (max-width: 1450px)": {
    width: "398px",
    flex: "0 0 398px",
  },
});

export const MainCol = styled.div({
  minWidth: 0,
  width: "1042px",
  flex: "0 0 1042px",

  "@media (max-width: 1450px)": {
    width: "auto",
    flex: "1 1 auto",
  },
});

export const MainContent = styled.div({
  paddingTop: 0,
});

export const MobileShell = styled.div({
  display: "none",

  "@media (max-width: 1200px)": {
    display: "block",
    width: "100%",
  },
});
