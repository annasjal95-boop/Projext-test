"use client";
import styled from "styled-components";

/* =========================================================
   MAIN WRAPPER & CONTAINERS
========================================================= */
export const YuroAIToolsWrapper = styled.div({
  position: "relative",
  zIndex: 1,
  width: "100%",
  margin: "0 auto",
  background: "#161616",
  border: "1px solid #282828",
  borderRadius: "4px",
  padding: "clamp(12px, 2vw, 20px)",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const WireframeContainer = styled.div({
  position: "relative",
  width: "100%",
  minHeight: "64px",
  background: "#0b0909",
  border: "1.5px solid #282828",
  borderRadius: "4px",
  padding: "clamp(10px, 2vw, 20px)",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  overflow: "hidden",
});

export const DashboardShell = styled.div({
  display: "flex",
  alignItems: "stretch",
  gap: "20px",
  width: "100%",
  minWidth: 0,

  "@media (max-width: 1024px)": {
    flexDirection: "column",
    gap: "12px",
  },
});

export const DashboardMain = styled.div({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const BottomFrame = styled.div({
  width: "100%",
  minHeight: "auto",
  background: "#161616",
  borderRadius: "4px",
  padding: "clamp(12px, 2vw, 20px)",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  gap: "20px",

  "@media (max-width: 900px)": {
    minHeight: "auto",
  },
});

export const ShowcasePanel = styled.div<{
  $height?: string;
  $position?: string;
  $src?: string;
}>(({ $height = "320px", $position = "center top", $src = "/images/dark mode.png" }) => ({
  width: "100%",
  height: $height,
  borderRadius: "4px",
  border: "1px solid #282828",
  background: `url('${$src}') ${$position}/cover no-repeat, #0d111a`,
  overflow: "hidden",
}));

export const ShowcaseScroller = styled.div({
  width: "100%",
  display: "flex",
  gap: "12px",
  overflowX: "auto",
  overflowY: "hidden",
  paddingBottom: "6px",
  scrollSnapType: "x mandatory",
  scrollbarWidth: "thin",

  "&::-webkit-scrollbar": {
    height: "6px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#2f2f2f",
    borderRadius: "999px",
  },
});

export const ShowcaseCard = styled.div<{ $src: string }>(({ $src }) => ({
  flex: "0 0 auto",
  width: "min(320px, 85%)",
  minWidth: "260px",
  height: "188px",
  borderRadius: "4px",
  border: "1px solid #282828",
  background: `url('${$src}') center/cover no-repeat, #0d111a`,
  scrollSnapAlign: "start",
  overflow: "hidden",
}));

export const WireframeVerticalScroller = styled.div({
  width: "min(1040px, 100%)",
  marginTop: "20px",
  marginInline: "auto",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: 0,
  gap: "16px",
});

export const WireframeVerticalCard = styled.div<{
  $height?: string;
}>(({ $height }) => ({
  width: "100%",
  height: $height || "auto",
  borderRadius: "4px",
  border: "1px solid #282828",
  background: "#161616",
  overflow: "hidden",
}));

export const WireframeVerticalImage = styled.img<{
  $fit?: "cover" | "contain";
}>(({ $fit = "cover" }) => ({
  width: "100%",
  height: "auto",
  display: "block",
  objectFit: $fit,
  background: "#0d111a",
}));

/* =========================================================
   CARD BASE
========================================================= */
const CardBase = styled.div<{
  $width?: string;
  $height?: string;
  $padding?: string;
}>(({ $width, $height, $padding }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: $padding || "15px",
  gap: "6.45px",
  position: "relative",
  width: $width || "100%",
  height: $height || "121.34px",
  background: "rgba(217, 217, 217, 0.2)",
  borderRadius: "7.75px",
  overflow: "hidden",
}));

export const ToolCardLarge = styled(CardBase)({
  width: "100%",
  height: "121.34px",
  padding: "15.49px 12.91px",
});

export const ToolCardSmall = styled(CardBase)({
  width: "100%",
  height: "121.34px",
  padding: "15.49px 14.2px",
});

export const CardContent = styled.div<{ width?: string; height?: string }>(
  ({ width, height }) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "7.75px",
    width: width || "133px",
    height: height || "77px",
    zIndex: 0,
  })
);

export const CardTitle = styled.h3<{ width?: string }>(({ width }) => ({
  width: width || "133px",
  fontFamily: "'Poppins', sans-serif",
  fontWeight: 700,
  fontSize: "11.62px",
  lineHeight: "15px",
  color: "#ffffff",
  margin: 0,
}));

export const CardDescription = styled.p<{ width?: string; height?: string }>(
  ({ width, height }) => ({
    width: width || "133px",
    height: height || "53px",
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 400,
    fontSize: "9.04px",
    lineHeight: "140%",
    color: "#aaaaaa",
    margin: 0,
    flexGrow: 1,
  })
);

export const CardImage = styled.div<{
  $src?: string;
  width: string;
  height: string;
  left?: string;
  top?: string;
}>(({ $src, width, height, left = "0px", top = "0px" }) => ({
  position: "absolute",
  width,
  height,
  left,
  top,
  background: `url(${$src || ""}) center/cover no-repeat`,
  borderRadius: "7.75px",
  zIndex: 1,
}));

export const CardImageBg = styled.div<{
  width?: string;
  height?: string;
  left?: string;
  top?: string;
}>(({ width = "100%", height = "100%", left = "0px", top = "0px" }) => ({
  position: "absolute",
  width,
  height,
  left,
  top,
  background: "#d9d9d9",
  borderRadius: "7.75px",
}));

/* =========================================================
   TOOLS SECTION & LAYOUT
========================================================= */
export const ToolsSection = styled.section({
  display: "flex",
  flexDirection: "column",
  gap: "15.49px",
  position: "relative",
  width: "100%",
  left: 0,
  minWidth: 0,
});

export const ToolsHeader = styled.div({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  height: "21.3px",
});

export const SectionTitle = styled.h2({
  fontFamily: "'Poppins', sans-serif",
  fontWeight: 700,
  fontSize: "16.14px",
  lineHeight: "15px",
  color: "#ffffff",
  margin: 0,
});

export const ToolsGrid = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "12.91px",
});

export const ToolsRow = styled.div({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)",
  gap: "12.91px",
  overflow: "visible",

  "@media (max-width: 1200px)": {
    gridTemplateColumns: "1fr",
  },
});
