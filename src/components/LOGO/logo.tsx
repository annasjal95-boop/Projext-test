import styled from "styled-components";
import SidebarNav from "@/components/header/sidebar/sidebar-nav";
import YuroAITools from "@/components/header/wireframe/wireframe";
import AIToolsSection from "@/components/header/bottom-frame/bottom";
import {
  BottomFrame,
  DashboardMain,
  DashboardShell,
  WireframeVerticalCard,
  WireframeVerticalImage,
  WireframeContainer,
  YuroAIToolsWrapper,
} from "@/components/header/bottom-frame/styled-frame";

const ImageStack = styled.div<{ $marginTop: string; $gap: string }>(({ $marginTop, $gap }) => ({
  marginTop: $marginTop,
  display: "flex",
  flexDirection: "column",
  gap: $gap,
}));

type WireframeProps = {
  view?: string;
};

type WireframeImageItem = {
  src: string;
  alt: string;
};

const STACK_WRAPPER_STYLE = { padding: "12px", gap: 0 } as const;
const STACK_CONTAINER_STYLE = { minHeight: "auto", padding: 0, gap: 0, border: "none", background: "transparent" } as const;
const STACK_BOTTOM_FRAME_STYLE = { padding: 0, gap: 0, background: "transparent" } as const;

const VIEW_IMAGE_STACKS: Record<string, WireframeImageItem[]> = {
  Projects: [
    { src: "/images/dark%20mode.png",       alt: "Projects dark mode 1" },
    { src: "/images/Wireframe%20-%206.png", alt: "Projects wireframe 1" },
    { src: "/images/dark%20mode.png",       alt: "Projects dark mode 2" },
    { src: "/images/Wireframe%20-%206.png", alt: "Projects wireframe 2" },
  ],
  About: [
    { src: "/images/dark%20mode.png",       alt: "About dark mode 1" },
    { src: "/images/Wireframe%20-%206.png", alt: "About wireframe 1" },
    { src: "/images/dark%20mode.png",       alt: "About dark mode 2" },
    { src: "/images/Wireframe%20-%206.png", alt: "About wireframe 2" },
  ],
  Pricing: [
    { src: "/images/dark%20mode.png",       alt: "Pricing dark mode 1" },
    { src: "/images/Wireframe%20-%206.png", alt: "Pricing wireframe 1" },
    { src: "/images/dark%20mode.png",       alt: "Pricing dark mode 2" },
    { src: "/images/Wireframe%20-%206.png", alt: "Pricing wireframe 2" },
  ],
  Templates: [
    { src: "/images/dark%20mode.png",       alt: "Templates dark mode 1" },
    { src: "/images/Wireframe%20-%206.png", alt: "Templates wireframe 1" },
    { src: "/images/dark%20mode.png",       alt: "Templates dark mode 2" },
    { src: "/images/Wireframe%20-%206.png", alt: "Templates wireframe 2" },
  ],
  FAQ: [
    { src: "/images/dark%20mode.png",       alt: "FAQ dark mode 1" },
    { src: "/images/Wireframe%20-%206.png", alt: "FAQ wireframe 1" },
    { src: "/images/dark%20mode.png",       alt: "FAQ dark mode 2" },
    { src: "/images/Wireframe%20-%206.png", alt: "FAQ wireframe 2" },
  ],
};

const Wireframe = ({ view = "Projects" }: WireframeProps) => {
  const imageStack = VIEW_IMAGE_STACKS[view] ?? VIEW_IMAGE_STACKS["Projects"];
  const showBottomShowcase = imageStack.length > 0;

  const renderWireframeItems = (items: WireframeImageItem[]) => (
    <ImageStack $marginTop="12px" $gap="10px">
      {items.map((image, index) => (
        <YuroAIToolsWrapper key={`${image.src}-${index}`} style={STACK_WRAPPER_STYLE}>
          <WireframeContainer style={STACK_CONTAINER_STYLE}>
            <BottomFrame style={STACK_BOTTOM_FRAME_STYLE}>
              <WireframeVerticalCard>
                <WireframeVerticalImage
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  $fit="cover"
                />
              </WireframeVerticalCard>
            </BottomFrame>
          </WireframeContainer>
        </YuroAIToolsWrapper>
      ))}
    </ImageStack>
  );

  return (
    <>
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

      {showBottomShowcase && renderWireframeItems(imageStack)}
    </>
  );
};

export default Wireframe;
