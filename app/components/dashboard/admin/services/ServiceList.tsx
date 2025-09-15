"use client";

import styled from "@emotion/styled";
import { useRouter } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import {
  AiOutlineSearch,
  AiOutlineEdit,
  AiOutlineDelete,
  AiOutlineClose,
} from "react-icons/ai";
import { BiShow } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { fetchMarketplaceItems } from "@/app/store/slices/serviceSlice";
import DeleteServiceModal from "./modals/DeleteModal";
import ProcedureForm from "./modals/ProcedureForm";

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
`;

interface ActionButtonProps {
  color: string;
}

type ServiceType = "product" | "procedure" | "labTest";

interface Service {
  id: string;
  clinicId: string;
  name: string;
  type: ServiceType;
}

interface ProcedureItem {
  id: string;
  name: string;
  type: string;
  price: number;
  status: string;
  description?: string;
  department?: string[];
  serviceStatus?: boolean;
  preConsultation?: boolean;
  procedureCost?: number;
  estimatedDuration?: string;
  downtime?: number;
  painLevel?: string;
  doctors?: number[];
  images?: string[];
  whatWeOffer?: string[];
  suppliesUsed?: string[];
  preProcedure?: string[];
  postProcedure?: string[];
  guidelines?: string[];
}

const ActionButton = styled.button<ActionButtonProps>`
  background: transparent;
  border: none;
  cursor: pointer;
  margin: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.color};
  font-size: 18px;

  &:hover {
    opacity: 0.8;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  border-radius: 12px 0 0 12px;
  background: transparent;
`;

const SearchButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 0 12px 12px 0;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    opacity: 0.9;
  }
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
`;

const Wrapper = styled.div`
  @media (min-width: 768px) {
    padding: 16px;
    border: 1px solid var(--stroke);
    border-radius: 16px;
    height: 800px;
    display: flex;
    flex-direction: column;
    gap: 1em;
    margin-bottom: 1em;
  }
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const HeadingText = styled.div`
  font-size: 20px;
`;

const LinkButton = styled.div`
  color: #7e7e7e;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
`;

const FilterRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const FiltersContainer = styled.div`
  display: flex;
  gap: 0.5em;
`;

interface FilterProps {
  active: boolean;
}

const Filter = styled.div<FilterProps>`
  border: ${(props) =>
    props.active
      ? "1px solid var(--primary-color);"
      : "1px solid var(--stroke);"};
  background: ${(props) =>
    props.active ? "var(--foundation)" : "transparent"};
  padding: 4px 12px;
  color: var(--primary-color);
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  transition: 0.2s all ease-in-out;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ItemTable = styled.div`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.th`
  text-align: left;
  font-size: 14px;
  font-weight: 500;
  color: #7e7e7e;
  padding: 12px 0;
  background-color: #f8fbff;
  border-bottom: 1px solid #f0f0f0;
  padding-left: 1em;
`;

const TableRow = styled.tr`
  border-bottom: 1px solid #f8f8f8;

  &:hover {
    background-color: #fafafa;
  }
`;

const TableData = styled.td`
  padding: 16px 0;
  vertical-align: middle;
  padding-left: 1em;
  height: 100%;
`;

const ItemInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.div<{ bgColor: string }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${(props) => props.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 500;
  font-size: 14px;
`;

const ItemDetails = styled.div``;

const ItemName = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

const ItemType = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

interface StatusBadgeProps {
  status: string;
}

const StatusBadge = styled.span<StatusBadgeProps>`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${(props) => {
    switch (props.status) {
      case "Available":
        return "#e8f5e8";
      case "Unavailable":
        return "#ffeaea";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "Available":
        return "#2d5a2d";
      case "Unavailable":
        return "#d32f2f";
      default:
        return "#666";
    }
  }};
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  width: 600px;
  max-width: 90%;
  background: var(
    --Yellow-Linear,
    linear-gradient(245deg, #fff 0%, #fff8f1 97.81%)
  );
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 20px;
    height: 20px;
  }
`;

const ModalWrapper = styled.div`
  padding: 1em;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
`;

const ModalTitle = styled.div`
  color: #000;
  background: white;
  padding: 1em;
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  line-height: 140%;
`;

const ModalTabs = styled.div`
  color: white;
  display: flex;
  gap: 8px;
  background: white;
  padding: 0 1em;
  padding-bottom: 1em;
`;

const TabButton = styled.div<{ active: boolean }>`
  padding: 4px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  text-align: center;
  color: var(--White, #fff);
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  background: ${(props) =>
    props.active ? "var(--color-primary)" : "var(--foundation)"};
  color: ${(props) => (props.active ? "white" : "black")};
  border: ${(props) =>
    props.active
      ? "1px solid var(--color-primary)"
      : "1px solid var(--color-stroke)"};
`;

const ModalBody = styled.div``;

const ServiceList = () => {
  const filters: string[] = ["All", "Products", "Procedures", "Lab Tests"];
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const dispatch: AppDispatch = useDispatch();

  const { marketplaceItems, status, error } = useSelector(
    (state: RootState) => state.service
  );
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data.id
  );

  useEffect(() => {
    if (clinicId && status === "idle") {
      dispatch(fetchMarketplaceItems(String(clinicId)));
    }
  }, [clinicId, status, dispatch]);

  const filteredItems = useMemo(() => {
    let items = marketplaceItems;

    // Category filter
    if (activeFilter === "Products") {
      items = items.filter((item) => item.type === "Product");
    } else if (activeFilter === "Procedures") {
      items = items.filter((item) => item.type === "Procedure");
    } else if (activeFilter === "Lab Tests") {
      items = items.filter((item) => item.type === "Lab Test");
    }

    // Search filter
    if (searchQuery) {
      items = items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return items;
  }, [marketplaceItems, activeFilter, searchQuery]);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [procedureToEdit, setProcedureToEdit] = useState<ProcedureItem | null>(
    null
  );

  const handleDeleteClick = (item: any) => {
    let formattedType: ServiceType;
    if (item.type === "Product") {
      formattedType = "product";
    } else if (item.type === "Procedure") {
      formattedType = "procedure";
    } else if (item.type === "Lab Test") {
      formattedType = "labTest";
    } else {
      console.error("Unexpected service type:", item.type);
      return;
    }

    if (!clinicId) {
      console.error("Clinic ID is not available for deletion.");
      return;
    }

    const serviceForDeletion: Service = {
      id: item.id,
      clinicId: clinicId,
      name: item.name,
      type: formattedType,
    };

    setServiceToDelete(serviceForDeletion);
    setShowDeleteModal(true);
  };
  const handleEditClick = (item: ProcedureItem) => {
    if (item.type === "Procedure") {
      console.log("Raw item data:", item); // Add this line
      const formData = convertToFormData(item);
      console.log("Converted form data:", formData); // Add this line
      setProcedureToEdit(item);
      setShowEditModal(true);
    }
  };

  const handleRowClick = (item: any) => {
    // Handle row click, e.g., navigate to item details page
    console.log("Clicked item:", item);
  };

  const getAvatarColor = (index: number) => {
    const colors = [
      "#3b82f6",
      "#10b981",
      "#8b5cf6",
      "#f59e0b",
      "#ef4444",
      "#06b6d4",
    ];
    return colors[index % colors.length];
  };

  const convertToFormData = (item: ProcedureItem) => {
    const original = item.originalItem;
    return {
      procedureName: original.procedureName || "",
      description: original.description || "",
      department: original.department || [],
      serviceStatus: original.serviceStatus ?? true,
      preConsultation: original.preConsultation ?? false,
      procedureCost: Number(original.procedureCost) || 0,
      estimatedDuration: original.estimatedDuration || "",
      downtime: original.downtime || 0,
      painLevel: original.painLevel || "",
      doctors: original.doctors?.map((d) => d.doctorId) || [],
      images: [],
      whatWeOffer: original.offers?.map((o) => o.offer) || [],
      suppliesUsed: original.supplies?.map((s) => s.supply) || [],
      preProcedure: original.preSteps?.map((p) => p.step) || [],
      postProcedure: original.postSteps?.map((p) => p.step) || [],
      guidelines: original.guidelines?.map((g) => g.category) || [],
    };
  };

  return (
    <Wrapper>
      <TopRow>
        <HeadingText>Service List</HeadingText>
        <LinkButton>View All</LinkButton>
      </TopRow>

      <FilterRow>
        <FiltersContainer>
          {filters.map((filter) => (
            <Filter
              key={filter}
              active={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </Filter>
          ))}
        </FiltersContainer>
        <SearchBarContainer>
          <SearchIconWrapper>
            <AiOutlineSearch size={18} />
          </SearchIconWrapper>
          <SearchInput
            placeholder="Search for anything"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>
      </FilterRow>

      <ItemTable>
        <Table>
          <thead>
            <tr>
              <TableHeader>Name</TableHeader>
              <TableHeader>Type</TableHeader>
              <TableHeader>Price</TableHeader>
              <TableHeader>Status</TableHeader>
              <TableHeader>Actions</TableHeader>
            </tr>
          </thead>
          <tbody>
            {status === "loading" && (
              <tr>
                <td colSpan={5}>Loading...</td>
              </tr>
            )}
            {status === "failed" && (
              <tr>
                <td colSpan={5}>{error}</td>
              </tr>
            )}
            {status === "succeeded" &&
              filteredItems.map((item, index) => (
                <TableRow
                  key={item.id}
                  onClick={() => handleRowClick(item)}
                  style={{ cursor: "pointer" }}
                >
                  <TableData>
                    <ItemInfo>
                      <Avatar bgColor={getAvatarColor(index)}>
                        {item.type ? item.type[0] : "S"}
                      </Avatar>
                      <ItemDetails>
                        <ItemName>{item.name}</ItemName>
                      </ItemDetails>
                    </ItemInfo>
                  </TableData>

                  <TableData>{item.type}</TableData>
                  <TableData>{item.price}</TableData>

                  <TableData>
                    <StatusBadge status={item.status}>
                      {item.status}
                    </StatusBadge>
                  </TableData>
                  <TableData
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "8px",
                      height: "75px",
                    }}
                  >
                    <ActionButton
                      color="var(--color-highlight)"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRowClick(item);
                      }}
                    >
                      <BiShow />
                    </ActionButton>

                    <ActionButton
                      color="var(--color-primary)"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditClick(item);
                      }}
                    >
                      <AiOutlineEdit />
                    </ActionButton>

                    <ActionButton
                      color="#ef4444"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteClick(item);
                      }}
                    >
                      <AiOutlineDelete />
                    </ActionButton>
                  </TableData>
                </TableRow>
              ))}
          </tbody>
        </Table>
      </ItemTable>

      <DeleteServiceModal
        show={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setServiceToDelete(null);
        }}
        serviceToDelete={serviceToDelete}
      />

      {showEditModal && procedureToEdit && (
        <ModalOverlay>
          <ModalContainer>
            <CloseButton onClick={() => setShowEditModal(false)}>
              <AiOutlineClose />
            </CloseButton>
            <ModalWrapper>
              <ModalTitle>Edit Procedure</ModalTitle>
              <ModalTabs>
                <TabButton active={true}>Procedure</TabButton>
              </ModalTabs>

              <ModalBody>
                <ProcedureForm
                  onClose={() => {
                    setShowEditModal(false);
                    setProcedureToEdit(null);
                  }}
                  onShowPreview={(data, doctors) => {
                    // Handle preview if needed
                  }}
                  initialData={convertToFormData(procedureToEdit)}
                  isEditing={true}
                  procedureId={procedureToEdit.id}
                />
              </ModalBody>
            </ModalWrapper>
          </ModalContainer>
        </ModalOverlay>
      )}
    </Wrapper>
  );
};

export default ServiceList;
