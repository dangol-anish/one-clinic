import React from 'react'
import styled from "@emotion/styled";
import Image from 'next/image';
import BackButtonIcon from "@/public/service-detail/BackButton.svg";

const ImageWrapper = styled.div`
padding: 16px 16px;

 @media (min-width: 768px) {
 display: none;
  }

`;

const BackButton = () => {
  return (
    <ImageWrapper>
        <Image
        src={BackButtonIcon}
        height={24}
        width={24}
        alt='Back button'
        />
    </ImageWrapper>
  )
}

export default BackButton