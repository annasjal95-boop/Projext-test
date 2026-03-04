"use client";
import styled from "styled-components";

export const NavbarBackground = styled.div({
  width: "100%",
  minHeight: "70px",
  background: "url('/bg-blur.png') center/cover no-repeat, #2B2B2B",
  backgroundBlendMode: "color-burn, normal",
  display: "flex",
  alignItems: "center",
  padding: "0 clamp(16px, 3vw, 40px)",
  boxSizing: "border-box",
  overflow: "visible",

  "@media (max-width: 640px)": {
    minHeight: "60px",
  },
});

export const Navbar = styled.nav({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  minHeight: "22px",
  gap: "18px",
});

export const MenuItems = styled.div({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: "clamp(18px, 3vw, 32px)",
  minWidth: 0,
  flex: "1 1 auto",
  order: 0,
  overflowX: "auto",
  overflowY: "visible",
  whiteSpace: "nowrap",
  scrollbarWidth: "none",

  "&::-webkit-scrollbar": {
    display: "none",
  },
});

export const MenuItem = styled.button<{ $active?: boolean }>(({ $active }) => ({
  fontFamily: "'Switzer', sans-serif",
  fontWeight: $active ? 600 : 400,
  fontSize: "14px",
  lineHeight: "105%",
  color: $active ? "#FFFFFF" : "#8B8B8B",
  background: "none",
  border: "none",
  padding: "4px 0",
  flex: "0 0 auto",
  whiteSpace: "nowrap",
  cursor: "pointer",
  transition: "color .2s ease",

  "&:hover": {
    color: "#FFFFFF",
  },
}));

export const MenuItemWrap = styled.div({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  flex: "0 0 auto",
});

export const MenuItemHint = styled.div<{ $visible?: boolean }>(({ $visible }) => ({
  position: "absolute",
  left: "50%",
  bottom: "calc(100% + 8px)",
  transform: "translateX(-50%)",
  padding: "6px 8px",
  borderRadius: "8px",
  border: "1px dashed rgba(120,120,120,0.55)",
  background: "rgba(17,17,17,0.9)",
  color: "#c5c5c5",
  fontFamily: "'Switzer', sans-serif",
  fontSize: "10px",
  lineHeight: "140%",
  whiteSpace: "nowrap",
  pointerEvents: "none",
  opacity: $visible ? 1 : 0,
  visibility: $visible ? "visible" : "hidden",
  transition: "opacity .2s ease, visibility .2s ease",
  zIndex: 30,
}));

export const SocialIcons = styled.div({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: "clamp(8px, 1vw, 11px)",
  flexShrink: 0,
  flex: "none",
  order: 1,

  "@media (max-width: 680px)": {
    display: "none",
  },
});

export const IconButtonSocial = styled.a<{ $src: string }>(({ $src }) => ({
  display: "block",
  background: `url('${$src}') center/contain no-repeat`,
  flexShrink: 0,
  transition: "opacity .2s ease",
  cursor: "pointer",

  "&:hover": { opacity: 0.6 },
}));

export const IconLinkedin = styled(IconButtonSocial)({
  width: "22px",
  height: "22px",
  order: 0,
});

export const IconTwitter = styled(IconButtonSocial)({
  width: "22px",
  height: "22px",
  order: 1,
});

export const IconInstagram = styled(IconButtonSocial)({
  width: "20px",
  height: "20px",
  order: 2,
});

export const IconDribbble = styled(IconButtonSocial)({
  width: "17.88px",
  height: "17.88px",
  order: 3,
});

export const IconBehance = styled(IconButtonSocial)({
  width: "24.75px",
  height: "15.58px",
  order: 4,
});
