"use client";
import React, { useState } from "react";
import AddPatientModal from "@/app/components/dashboard/patient/AddPatientModal";
import styled from "@emotion/styled";
import AddAppointmentForm from "@/app/components/dashboard/admin/appointment/AddAppointmentForm";

const Wrapper = styled.div`
  background: red;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
`;

const Container = styled.div`
  background: blue;
  width: 90%;
  height: 100%;
  display: flex;
`;

const LeftContainer = styled.div`
  background: green;
  width: 50%;
  height: 100%;
`;
const RightContainer = styled.div`
  background: yellow;
  width: 50%;
  height: 100%;
`;

const Page = () => {
  return (
    <Wrapper>
      <Container>
        <LeftContainer>hello</LeftContainer>
        <RightContainer>
          <AddAppointmentForm onSubmit={() => {}} />
        </RightContainer>
      </Container>
    </Wrapper>
  );
};

export default Page;
