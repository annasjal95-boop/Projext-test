"use client";
import styled from 'styled-components';

export const CardWrapper = styled.div({
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  padding: "16px",
  gap: "10px",
  width: "340px",
  height: "200px",
  background: "radial-gradient(50% 50% at 50% 50%, #333333 0%, #272727 100%), url('/bg-blur.png')",
  border: "1px dashed #474747",
  borderRadius: "2px",
});

export const CardInner = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: "0px",
  gap: "20px",
  width: "308px",
  height: "168px",
  flex: "none",
  order: 0,
  alignSelf: "stretch",
  flexGrow: 1,
});

export const CardContent = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: "0px",
  gap: "16px",
  width: "308px",
  flex: "none",
  order: 0,
  alignSelf: "stretch",
  flexGrow: 1,
});

export const CardQuote = styled.p<{ $size?: number }>(({ $size }) => ({
  width: "308px",
  fontFamily: "'Switzer', sans-serif",
  fontStyle: "normal",
  fontWeight: 300,
  fontSize: `${$size ?? 16}px`,
  lineHeight: "125%",
  color: "#ffffff",
  flex: "none",
  order: 0,
  alignSelf: "stretch",
  flexGrow: 0,
  margin: 0,
}));

export const CardAuthor = styled.div({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  padding: "0px",
  gap: "12px",
  width: "308px",
  height: "46px",
  flex: "none",
  order: 1,
  alignSelf: "stretch",
  flexGrow: 0,
});

export const AuthorAvatar = styled.div<{ $src?: string }>(({ $src }) => ({
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  background: $src
    ? `url('${$src}') center/cover no-repeat`
    : "rgba(248, 217, 217, 0.2)",
  flex: "none",
  order: 0,
  flexGrow: 0,
}));

export const AuthorInfo = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: "0px",
  width: "260px",
  height: "46px",
  flex: "none",
  order: 1,
  flexGrow: 1,
});

export const AuthorName = styled.span({
  width: "260px",
  height: "26px",
  fontFamily: "'Switzer', sans-serif",
  fontStyle: "normal",
  fontWeight: 300,
  fontSize: "16px",
  lineHeight: "145%",
  letterSpacing: "0.0025em",
  color: "#ffffff",
  flex: "none",
  order: 0,
  alignSelf: "stretch",
  flexGrow: 0,
});

export const AuthorRole = styled.span({
  width: "260px",
  height: "20px",
  fontFamily: "'Switzer', sans-serif",
  fontStyle: "normal",
  fontWeight: 300,
  fontSize: "14px",
  lineHeight: "145%",
  letterSpacing: "0.0025em",
  color: "#8e8e8e",
  flex: "none",
  order: 1,
  alignSelf: "stretch",
  flexGrow: 0,
});

export const ScrollContainer = styled.div({
  display: "flex",
  flexDirection: "row",
  gap: "16px",
  overflowX: "auto",
  padding: "16px",
  scrollSnapType: "x mandatory",
  WebkitOverflowScrolling: "touch",
  "&::-webkit-scrollbar": {
    display: "none",
  },
  scrollbarWidth: "none",
});

export const CardSnap = styled.div({
  scrollSnapAlign: "start",
  flexShrink: 0,
});
