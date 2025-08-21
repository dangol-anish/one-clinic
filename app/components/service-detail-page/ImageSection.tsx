"use client";

import styled from "@emotion/styled";
import Image from "next/image";
import BeforeAfter from "@/public/service-detail/BeforeAfter.svg";
import RowOne from "@/public/service-detail/RowOne.svg";
import RowTwo from "@/public/service-detail/RowTwo.svg";
import RowThree from "@/public/service-detail/RowThree.svg";
import RowFour from "@/public/service-detail/RowFour.svg";

const Layout = styled.div`

  margin: 0;
  padding: 0em 1em;
  position: relative;

`;

const Container = styled.div`
  height: 35vh;
  border-radius: 16px;
  position: relative; /* needed for Image with fill */
  overflow: hidden; /* prevents overflow */

`;

const Label = styled.div<{ position: "left" | "right" | "top" }>`
  position: absolute;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  padding: 4px 8px;
    font-weight: var(--font-h4-weight);
  border-radius: 6px;

  ${({ position }) =>
    position === "left" &&
    `
      bottom: 8px;
      left: 12px;
    `}

  ${({ position }) =>
    position === "right" &&
    `
      bottom: 8px;
      right: 12px;
    `}

  ${({ position }) =>
    position === "top" &&
    `
    text-align: center;
    width: 100%;
      top: 6px;
      left: 50%;
      transform: translateX(-50%);
    `}
`;

const PhotoRow = styled.div`
  width: 100%;
  height: 10vh;
  display: flex;
  justify-content: space-between;
  margin-top: 0.5em;
`;

const PhotoContainer = styled.div`
  width: 20vw;
  height: 100%;
  border-radius: 8px;
  position: relative; /* for image fill */
  overflow: hidden;
`;

const ImageSection = () => {
  const rowImages = [RowOne, RowTwo, RowThree, RowFour];

  return (
    <Layout>
      <Container>
        <Image
          src={BeforeAfter}
          alt="Before-After"
          fill
          style={{ objectFit: "cover" }}
        />
        <Label position="top">2 weeks post treatment</Label>
        <Label position="left">Before</Label>
        <Label position="right">After</Label>
      </Container>
      <PhotoRow>
        {rowImages.map((img, i) => (
          <PhotoContainer key={i}>
            <Image
              src={img}
              alt={`Row ${i + 1}`}
              fill
              style={{ objectFit: "cover" }}
            />
          </PhotoContainer>
        ))}
      </PhotoRow>
    </Layout>
  );
};

export default ImageSection;
