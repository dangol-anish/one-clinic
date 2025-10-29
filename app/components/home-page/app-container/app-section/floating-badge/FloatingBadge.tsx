import styled from "@emotion/styled";
import { motion } from "framer-motion";
import Image from "next/image";

import Face1 from "@/public/home-page/faces/face1.svg";
import Face2 from "@/public/home-page/faces/face2.svg";
import Face3 from "@/public/home-page/faces/face3.svg";
import Face4 from "@/public/home-page/faces/face4.svg";

export default function FloatingBadge() {
  const faces = [Face1, Face2, Face3, Face4];

  return (
    <Card
      initial={{ y: 0 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
    >
      <Number>500+</Number>
      <Label>Active Users</Label>
      <Avatars>
        {faces.map((face, i) => (
          <AvatarWrapper key={i}>
            <StyledImage
              src={face}
              alt={`User ${i + 1}`}
              width={40}
              height={40}
            />
          </AvatarWrapper>
        ))}
      </Avatars>
    </Card>
  );
}

// Make the styled component a motion element so motion props are typed.
const Card = styled(motion.div)`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  padding: 8px;
  width: 400px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5em;
`;

const Number = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: white;
  margin: 0;
`;

const Label = styled.p`
  font-size: 24px;
  font-weight: bold;
  color: white;
`;

const Avatars = styled.div`
  display: flex;
  justify-content: center;
`;

const AvatarWrapper = styled.div`
  &:not(:first-of-type) {
    margin-left: -8px;
  }
`;

const StyledImage = styled(Image)`
  border-radius: 50%;
  overflow: hidden;
`;
