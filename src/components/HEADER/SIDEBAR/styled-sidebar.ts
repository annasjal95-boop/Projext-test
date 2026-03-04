import styled from "styled-components"

/* ───────────────── BASE CONSTANTS ───────────────── */

const poppins = "'Poppins', sans-serif"
const manrope = "'Manrope', sans-serif"

/* ───────────────── SIDEBAR LAYOUT ───────────────── */

export const Sidebar = styled.aside({
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",

  padding: "20px 12px",

  position: "relative",
  top: "auto",
  alignSelf: "stretch",

  width: "180px",
  height: "680px",
  flexShrink: 0,

  background: "#010001",
  borderRight: "1px solid #181818",

  "@media (max-width: 1024px)": {
    position: "relative",
    top: "auto",
    width: "100%",
    height: "auto",
    maxHeight: "none",
    padding: "12px 10px",
    borderRight: "none",
    borderBottom: "1px solid #181818",
  },
})

export const SidebarTop = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  marginBottom: "10px",
})

export const SidebarMiddle = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  flex: 1,
  overflowY: "auto",

  scrollbarWidth: "thin",

  "&::-webkit-scrollbar": {
    width: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#2a2a2a",
    borderRadius: "4px",
  },

  "@media (max-width: 1024px)": {
    flex: "none",
    maxHeight: "280px",
  },
})

export const SidebarBottom = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  paddingTop: "10px",
  borderTop: "1px solid #181818",
})

/* ───────────────── LOGO ───────────────── */

export const SidebarLogo = styled.div({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
})

export const SidebarLogoText = styled.span({
  fontFamily: poppins,
  fontWeight: 700,
  fontSize: "13px",
  color: "#FAFAFA",
})

/* ───────────────── GROUP ───────────────── */

export const SectionGroup = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  width: "100%",
})

/* ───────────────── MENU ITEM ───────────────── */

interface MenuItemProps {
  $active?: boolean
  $height?: string
  $justify?: "center" | "flex-start"
}

export const MenuItem = styled.button<MenuItemProps>(
  ({ $active, $height = "32px", $justify = "center" }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: $justify,
    gap: "8px",

    width: "100%",
    height: $height,

    padding: "8px 10px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",

    background: $active ? "#222222" : "transparent",
    transition: "background .15s ease",

    "&:hover": {
      background: "#222222",
    },
  })
)

export const CreditsMenuItem = styled(MenuItem)({
  position: "relative",
  isolation: "isolate",
})

/* ───────────────── DECOR ───────────────── */

export const WalletDecor = styled.div({
  position: "absolute",
  width: "45px",
  height: "45px",
  right: "-10px",
  top: "-10px",

  opacity: 0.4,
  transform: "rotate(-13deg)",
  pointerEvents: "none",

  background: "url('/icons/wallet.png') center/contain no-repeat",
})

/* ───────────────── CREDITS ───────────────── */

export const CreditsPillRow = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "4px",
  width: "100%",
})

export const TopUpButton = styled.button({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "5px 8px",

  background: "linear-gradient(180deg, #AE86F7 0%, #573C8A 100%)",
  borderRadius: "40px",
  border: "none",
  cursor: "pointer",

  fontFamily: manrope,
  fontWeight: 600,
  fontSize: "7px",
  color: "#DEDEDE",
})

export const RenewPill = styled.div({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "5px 8px",

  background: "#010001",
  border: "1px solid rgba(130, 130, 130, 0.2)",
  borderRadius: "40px",

  fontFamily: manrope,
  fontSize: "7px",
  color: "#A9A9A9",
})

/* ───────────────── TEXT & ICON ───────────────── */

export const SectionLabel = styled.span({
  fontFamily: poppins,
  fontWeight: 500,
  fontSize: "11px",
  color: "#B9B9B9",
})

export const MenuIcon = styled.img<{ $size?: string }>(
  ({ $size = "16px" }) => ({
    width: $size,
    height: $size,
  })
)

export const ChevronIcon = styled.img<{ $rotate?: boolean }>(
  ({ $rotate }) => ({
    width: "10px",
    height: "10px",
    transition: "transform .2s ease",
    transform: $rotate ? "rotate(0deg)" : "rotate(180deg)",
  })
)

export const MenuLabel = styled.span<{ $large?: boolean }>(
  ({ $large }) => ({
    fontFamily: poppins,
    fontSize: $large ? "10px" : "9px",
    color: "#DEDEDE",
    flex: 1,
  })
)

/* ───────────────── SUBMENU ───────────────── */

export const SubMenuGroup = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "3px",
  width: "100%",
  position: "relative",
})

export const ConnectorLine = styled.div({
  position: "absolute",
  left: "16px",
  top: "34px",
  bottom: 0,
  borderLeft: "1px solid #181818",
  pointerEvents: "none",
})
