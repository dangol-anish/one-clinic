"use client";

import dynamic from "next/dynamic";

import styled from "@emotion/styled";
import BackButton from "@/app/components/shared/service-detail-page/BackButton";
import ImageSection from "@/app/components/shared/service-detail-page/ImageSection";
import HeadingSection from "@/app/components/shared/service-detail-page/heading-section/HeadingSection";
import WhatWeOffer from "@/app/components/shared/service-detail-page/heading-section/WhatWeOffer";
import SpecializedDoctor from "@/app/components/shared/service-detail-page/heading-section/SpecializedDoctor";

const Layout = styled.div`

background: white;
  margin: 0;

  position: relative;

  @media (max-width: 768px) {
    min-height: 100vh;
    padding: 1em 0;
  }
`;

const MainLayout = dynamic(
  () => import("../../../components/shared/main-layout"),
  {
    ssr: false,
  }
);


export default function Home() {
  type HeadlinePart = {
    text: string;
    color: "softPeach" | "primaryDark";
  };

  return (
    <MainLayout>
     <Layout>
        <BackButton/>
        <ImageSection/>
        <HeadingSection/>
        <WhatWeOffer/>
        <SpecializedDoctor/>
     </Layout>
    </MainLayout>
  );
}
