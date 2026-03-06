import SidebarNav from "../HEADER/SIDEBAR/SidebarNav";
import YuroAITools from "../HEADER/WIREFRAME/wirefrema";
import AIToolsSection from "@/components/HEADER/BOTTOM_FRAME/bottom";
import {
  BottomFrame,
  DashboardMain,
  DashboardShell,
  WireframeVerticalCard,
  WireframeContainer,
  YuroAIToolsWrapper,
} from "@/components/HEADER/BOTTOM_FRAME/styled-frame";
import HeroPage from "../HERO/hero";
import ACEBDesktop from "../ACEB/aceb";

const Wireframe = (_props: { view?: string }) => (
  <>
    {/* ── Main dashboard shell ─────────────────────────────────── */}
    <YuroAIToolsWrapper>
      <WireframeContainer>
        <DashboardShell>
          <SidebarNav />
          <DashboardMain>
            <YuroAITools />
            <BottomFrame>
              <AIToolsSection />
            </BottomFrame>
          </DashboardMain>
        </DashboardShell>
      </WireframeContainer>
    </YuroAIToolsWrapper>

    {/* ── Hero preview card ────────────────────────────────────── */}
    <YuroAIToolsWrapper style={{ padding: "12px", marginTop: "12px" }}>
      <WireframeContainer style={{ minHeight: "auto", padding: 0, border: "none", background: "transparent" }}>
        <BottomFrame style={{ padding: 0, background: "transparent" }}>
          <WireframeVerticalCard>
            <HeroPage />
          </WireframeVerticalCard>
        </BottomFrame>
      </WireframeContainer>
    </YuroAIToolsWrapper>

    <YuroAIToolsWrapper style={{ padding: "12px", marginTop: "12px" }}>
      <WireframeContainer style={{ minHeight: "auto", padding: 0, border: "none", background: "transparent" }}>
        <BottomFrame style={{ padding: 0, background: "transparent" }}>
          <WireframeVerticalCard>
            <ACEBDesktop />
          </WireframeVerticalCard>
        </BottomFrame>
      </WireframeContainer>
    </YuroAIToolsWrapper>
  </>
);

export default Wireframe;