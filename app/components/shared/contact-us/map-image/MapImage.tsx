import Image from 'next/image'
import React from 'react'
import MapImage from "@/public/contact-us/map.svg";
import styled from '@emotion/styled';



const Content = styled.div`
display: none;
  @media (min-width: 768px) {
 display: flex;
  }
`;


const MapImageSection = () => {
  return (
    <Content>
    
      <Image
  src={MapImage}
  alt="Map Image"
  className="map-image"
  style={{ width: "100%", height: "auto" }}
/></Content>
  )
}

export default MapImageSection