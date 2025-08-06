import React from "react";
import styled from "@emotion/styled";

const BackgroundContainer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1; /* Behind the image (which is z-index: 2) */
`;

const ColorLayer = styled.div`
  position: absolute;
  width: 220px;
  height: 220px;
  filter: blur(100px);
  opacity: 0.5;
  border-radius: 50%;
`;

const YellowBlob = styled(ColorLayer)`
  top: 20%;
  left: 30%;
  background: radial-gradient(circle, yellow 30%, transparent 80%);
`;

const CyanBlob = styled(ColorLayer)`
  top: 10%;
  right: 25%;
  background: radial-gradient(circle, cyan 40%, transparent 85%);
`;

const OrangeBlob = styled(ColorLayer)`
  bottom: 15%;
  left: 25%;
  background: radial-gradient(circle, orange 40%, transparent 85%);
`;

const PurpleBlob = styled(ColorLayer)`
  bottom: 10%;
  right: 30%;
  background: radial-gradient(circle, purple 40%, transparent 85%);
`;

const BlurredColorBlobs: React.FC = () => (
  <BackgroundContainer>
    <YellowBlob />
    <CyanBlob />
    <OrangeBlob />
    <PurpleBlob />
  </BackgroundContainer>
);

export default BlurredColorBlobs;
