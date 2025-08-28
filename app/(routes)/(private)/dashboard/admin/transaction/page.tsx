"use client";
import ServiceDashboardStats from "@/app/components/dashboard/admin/services/ServiceDashboardStats";
import ServiceList from "@/app/components/dashboard/admin/services/ServiceList";
import TeamDashboardStats from "@/app/components/dashboard/admin/team/TeamDashboardStats";
import TeamList from "@/app/components/dashboard/admin/team/TeamList";
import TransactionDashboardStats from "@/app/components/dashboard/admin/transaction/TransactionDashboardStats";
import TransactionList from "@/app/components/dashboard/admin/transaction/TransactionList";
import styled from "@emotion/styled";

const Wrapper = styled.span`
  @media (min-width: 768px) {
    min-width: 100vw;
    min-height: 100vh;
    display: flex;

    flex-direction: column;
    align-items: center;
  }
`;

const Container = styled.span`
  @media (min-width: 768px) {
    background: white;
    display: flex;
    width: 90%;
    display: flex;
    flex-direction: column;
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
          <TransactionDashboardStats />

          <TransactionList />
        </DashboardContent>
      </Container>
    </>
  );
};

export default page;
