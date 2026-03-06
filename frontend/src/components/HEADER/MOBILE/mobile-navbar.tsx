"use client";
import { useState } from "react";
import {
  MobilePage,
  MobileHeader,
  Brand,
  Chip,
  ChipDot,
  MenuButton,
  TopGuideLeft,
  TopGuideRight,
  HeroSection,
  Headline,
  ProjectButton,
  ProjectAvatar,
  ProjectText,
  ProjectIcon,
  TagsBlock,
  TagRow,
  Tag,
  LogosBlock,
  LogoRow,
  Logo,
  MorePill,
  SectionDivider,
  WallSection,
  WallTitle,
  TestimonialCard,
  Quote,
  Author,
  AuthorAvatar,
  AuthorMeta,
  AuthorName,
  AuthorRole,
  Dots,
  DotActive,
  PreviewStack,
  PreviewCard,
  PreviewImageDark,
  PreviewImageWireframe,
} from "./styled-mobile-navbar";

const TAG_ROWS = [
  ["Mobile App Design", "UI/UX Design", "Brand Identity"],
  ["Framer Development", "Icon Design", "Product Design"],
];

const LOGO_ROWS = [
  [
    { src: "/logos/bibit.png",     alt: "Bibit" },
    { src: "/logos/stockbit.png",  alt: "Stockbit" },
    { src: "/logos/univus.png",    alt: "Univus" },
    { src: "/logos/regentech.png", alt: "Regentech" },
    { src: "/logos/ichef.png",     alt: "iChef" },
  ],
  [
    { src: "/logos/suites.png",    alt: "Suites" },
    { src: "/logos/kanu.png",      alt: "AKIN" },
    { src: "/logos/yuro.png",      alt: "Yuro" },
    { src: "/logos/kanu-group.png",alt: "Kanu" },
    { src: "/logos/validaze.png",  alt: "Validaze" },
  ],
];

const MobileNavbar = () => {
  const [projectActive, setProjectActive] = useState(false);

  return (
    <MobilePage>
      <MobileHeader>
        <Brand>ARJ</Brand>

        <Chip>
          <ChipDot />
          <span>2 slot left this month</span>
        </Chip>

        <MenuButton aria-label="Open menu" type="button">
          <span /><span /><span />
        </MenuButton>

        <TopGuideLeft />
        <TopGuideRight />
      </MobileHeader>

      <HeroSection>
        <Headline>
          Mobile + Website Designer for AI, Stocks, Crypto and Web3 Products.
        </Headline>

        <ProjectButton
          type="button"
          $active={projectActive}
          onClick={() => setProjectActive(true)}
        >
          <ProjectAvatar />
          <ProjectText $active={projectActive}>Start a project</ProjectText>
          <ProjectIcon $active={projectActive} />
        </ProjectButton>

        <TagsBlock>
          {TAG_ROWS.map((row) => (
            <TagRow key={row.join("-")}>
              {row.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </TagRow>
          ))}
        </TagsBlock>

        <LogosBlock>
          {LOGO_ROWS.map((row, rowIndex) => (
            <LogoRow key={`logo-row-${rowIndex}`}>
              {row.map((logo) => (
                <Logo key={logo.alt} $src={logo.src} aria-label={logo.alt} />
              ))}
              {rowIndex === 1 && <MorePill>20+ more</MorePill>}
            </LogoRow>
          ))}
        </LogosBlock>
      </HeroSection>

      <SectionDivider />

      <WallSection>
        <WallTitle>
          Wall of love from people <span aria-hidden>{"❤️"}</span>
        </WallTitle>

        <TestimonialCard>
          <Quote>
            Aan has excellent taste in visual design, his works will please your eyes at first sight.
          </Quote>
          <Author>
            <AuthorAvatar $src="/testimonials/feri-ardi.png" />
            <AuthorMeta>
              <AuthorName>Feri Ardi</AuthorName>
              <AuthorRole>Head of Design Stockbit & Bibit</AuthorRole>
            </AuthorMeta>
          </Author>
        </TestimonialCard>

        <Dots aria-hidden>
          <DotActive />
          <span /><span /><span /><span /><span />
        </Dots>
      </WallSection>

      <SectionDivider />

      <PreviewStack>
        <PreviewCard><PreviewImageDark /></PreviewCard>
        <PreviewCard><PreviewImageWireframe /></PreviewCard>
        <PreviewCard><PreviewImageDark /></PreviewCard>
      </PreviewStack>
    </MobilePage>
  );
};

export default MobileNavbar;
