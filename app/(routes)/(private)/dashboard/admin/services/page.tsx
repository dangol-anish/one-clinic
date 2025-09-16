"use client";
import ServiceDashboardStats from "@/app/components/dashboard/admin/services/ServiceDashboardStats";
import ServiceList from "@/app/components/dashboard/admin/services/ServiceList";
import styled from "@emotion/styled";

const Wrapper = styled.span`
  @media (min-width: 768px) {
    min-width: 100vw;
    min-height: 100vh;
    display: flex;

    flex-direction: column;
    align-items: center;

    /* Hide both horizontal and vertical scrollbars, keep scroll functional */
    -ms-overflow-style: none; /* IE and Edge */
    scrollbar-width: none; /* Firefox */
    &::-webkit-scrollbar { /* Chrome, Safari, Opera */
      display: none;
    }
  }
`;

const Container = styled.span`
  @media (min-width: 768px) {
    background: white;
    display: flex;
    width: 90%;
    display: flex;
    flex-direction: column;

    /* Hide scrollbars inside container as well */
    -ms-overflow-style: none;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const DashboardContent = styled.span`
  @media (min-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 1em;
  }
`;

const page = () => {
  return (
    <>
      <Container>
        <DashboardContent>
          <ServiceDashboardStats />

          <ServiceList />
        </DashboardContent>
      </Container>
    </>
  );
};

export default page;
