"use client";
import styled from 'styled-components';

/* =========================================================
   CONTAINER & SIDEBAR
========================================================= */

export const Container = styled.div({
  position: 'relative',
  width: 'min(398px, 100%)',
  maxWidth: '398px',
  flexShrink: 0,
  minHeight: '900px',
  height: '100%',
  overflow: 'hidden',
  background: "url('/bg-blur.png') center/cover no-repeat, #2b2b2b",
  backgroundBlendMode: 'color-burn, normal',

  '@media (max-width: 1024px)': {
    maxWidth: '100%',
  },
});

export const SidebarPanel = styled.div<{ $fullWidth?: boolean }>(({ $fullWidth }) => ({
  position: 'absolute',
  width: $fullWidth ? '100%' : 'calc(100% - 4px)',
  height: '492px',
  left: 0,
  top: '70px',
  background: '#2B2B2B',
}));

/* =========================================================
   LOGO & LABELS
========================================================= */

export const Logo = styled.span({
  position: 'absolute',
  width: '40px',
  height: '31px',
  left: '32px',
  top: '19px',
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 700,
  fontSize: '18px',
  lineHeight: '105%',
  display: 'flex',
  alignItems: 'center',
  textAlign: 'center',
  color: '#b2b2b2',
});

export const Label = styled.p({
  position: 'absolute',
  left: '142px',
  top: '592px',
  margin: 0,
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: '10px',
  lineHeight: '170%',
  display: 'flex',
  alignItems: 'center',
  whiteSpace: 'nowrap',
  color: '#B8B8B8',
});

/* =========================================================
   DIVIDERS
========================================================= */

const VLine = styled.div({
  width: '1px',
  height: '100%',
  borderLeft: '1.38px dashed rgba(86, 86, 86, 0.9)',
  pointerEvents: 'none',
});

const HLine = styled.div({
  width: '100%',
  borderTop: '1.38px dashed rgba(86, 86, 86, 0.9)',
  pointerEvents: 'none',
});

export const Divider = styled.div({
  position: 'absolute',
  top: 0,
  left: '103px',
  width: '6px',
  height: '70px',
  display: 'flex',
  justifyContent: 'space-between',
  zIndex: 5,
});

export const DividerLineLeft = styled(VLine)({});
export const DividerLineRight = styled(VLine)({});

export const NavBorderBottom = styled(HLine)({
  position: 'absolute',
  top: '70px',
  left: 0,
  right: 0,
  pointerEvents: 'none',
  zIndex: 5,
});

export const RightBorder = styled.div<{ $integrated?: boolean }>(({ $integrated }) => ({
  position: 'absolute',
  top: 0,
  right: 0,
  width: $integrated ? '1px' : '4px',
  height: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  pointerEvents: 'none',
  zIndex: 5,
}));

export const RightBorderLineLeft = styled(VLine)({});
export const RightBorderLineRight = styled(VLine)({});

export const BottomDoubleLine = styled.div<{ $fullWidth?: boolean }>(({ $fullWidth }) => ({
  position: 'absolute',
  left: 0,
  top: '562px',
  width: $fullWidth ? '100%' : 'calc(100% - 4px)',
  height: '6px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  pointerEvents: 'none',
  zIndex: 5,
}));

export const BottomLine = styled(HLine)({});

/* =========================================================
   BADGE & TAG BASE
========================================================= */

const HoverCard = styled.div({
  display: 'flex',
  alignItems: 'center',
  borderRadius: '50px',
  border: '1px dashed #5B5B5B',
  background: 'radial-gradient(#2b2b2b 0%, #343434 100%)',
  cursor: 'pointer',
  transition: 'border-color .25s, transform .25s',
  willChange: 'transform',
  '&:hover': {
    borderColor: '#7a7a7a',
    transform: 'translateY(-1px)',
  },
});

export const Badge = styled(HoverCard)({
  padding: '6px 12px',
  gap: '4px',
  width: '144px',
  height: '32px',
  position: 'absolute',
  left: '141px',
  top: '19px',
});

export const BadgeDot = styled.div({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  background: 'radial-gradient(#4dcdff 0%, #0791c8 100%)',
});

export const BadgeText = styled.span({
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: '12px',
  lineHeight: '165%',
  color: '#b8b8b8',
});

export const TopTime = styled.span({
  position: "absolute",
  top: "22px",
  right: "18px",
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: "12px",
  lineHeight: "170%",
  color: "#8A8A8A",
  zIndex: 6,
  userSelect: "none",
});

/* Tags */

export const Tag = styled(HoverCard)({
  padding: '4px 12px',
  gap: '8px',
  height: '25px',
});

export const TagLabel = styled.span({
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: '10px',
  lineHeight: '170%',
  color: '#B8B8B8',
});

/* =========================================================
   HERO & CONTENT
========================================================= */

export const HeroWrapper = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  position: 'relative',
  width: '340px',
  minHeight: '415px',
  height: 'auto',
  left: '32px',
  top: '106px',
});

export const HeadlineBlock = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '26px',
  width: '340px',
  height: '327px',
});

export const HeadlineText = styled.h1({
  margin: 0,
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 300,
  fontSize: '38px',
  lineHeight: '110%',
  color: '#858585',
  letterSpacing: '-0.02em',
});

export const HeadlineEmphasis = styled.span({
  fontStyle: 'italic',
  color: '#e4e4e4',
});

export const CTABlock = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  width: '340px',
  height: '138px',
});

export const StoryBlock = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "24px",
  width: "335px",
  height: "438px",
});

export const StoryParagraph = styled.p({
  margin: 0,
  width: "335px",
  height: "372px",
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 300,
  fontSize: "26px",
  lineHeight: "120%",
  letterSpacing: "-0.02em",
  color: "#ffffff",
});

export const PricingBlock = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "26px",
  width: "342px",
  height: "290px",
});

export const PricingTitle = styled.h2({
  margin: 0,
  width: "342px",
  fontFamily: "'Switzer', sans-serif",
  fontStyle: "italic",
  fontWeight: 300,
  fontSize: "28px",
  lineHeight: "120%",
  color: "#f0f0f0",
});

export const PricingList = styled.ul({
  margin: 0,
  paddingLeft: "28px",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "12px",
  width: "342px",
  minHeight: "160px",
  color: "#ffffff",
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 300,
  fontSize: "28px",
  lineHeight: "120%",
});

export const PricingItem = styled.li({
  width: "342px",
});

export const PricingLink = styled.a({
  fontFamily: "'Switzer', sans-serif",
  fontSize: "12px",
  lineHeight: "170%",
  color: "#ffffff",
  textDecoration: "underline",
  width: "fit-content",
});

export const PricingCTAWrap = styled.div({
  width: "342px",
  height: "44px",
});

/* =========================================================
   TAGS COLUMN
========================================================= */

export const TagsColumn = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  width: '340px',
  height: '66px',
});

export const TagRow = styled.div({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '10px',
  width: '340px',
  height: '25px',
});

/* =========================================================
   LOGOS & MORE PILL
========================================================= */

export const LogoBase = styled.div<{ $width: string; $height: string; $src: string }>(
  ({ $width, $height, $src }) => ({
    width: $width,
    height: $height,
    background: `url(${$src}) center/contain no-repeat`,
    backgroundSize: 'contain',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    flex: 'none',
  })
);

export const LogosSection = styled.div({
  display: 'flex',
  flexDirection: 'column',
  width: '340px',
  height: '64px',
});

export const LogoRow = styled.div({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '12px',
  width: '340px',
  height: '32px',
});

export const MorePill = styled(HoverCard)({
  borderRadius: '1000px',
  padding: '0px 9px',
  gap: '8px',
  width: '62px',
  height: '17px',
});

export const MorePillInner = styled.div({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '44px',
  height: '17px',
});

export const MorePillLabel = styled.span({
  width: '44px',
  height: '17px',
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: '10px',
  lineHeight: '170%',
  color: '#B8B8B8',
});

/* =========================================================
   WALL OF LOVE
========================================================= */

export const Section = styled.section({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '18px',
  position: 'absolute',
  width: '340px',
  height: '206px',
  left: '32px',
  top: '627px',
});

export const Article = styled.article({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '340px',
  height: '182px',
  overflow: 'hidden',
});

export const Nav = styled.nav({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '8px',
  width: '76px',
  height: '6px',
});

export const Dot = styled.span<{ $active?: boolean }>(({ $active }) => ({
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  background: $active ? '#ADADAD' : '#414141',
}));
