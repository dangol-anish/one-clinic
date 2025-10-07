import styled from "@emotion/styled";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import {
  getMedicalStaff,
  deleteMedicalStaff,
} from "@/app/services/medicalStaffService";
import {
  getManagementTeam,
  deleteManagementTeam,
} from "@/app/services/managementTeamService";

import { useDispatch, useSelector } from "react-redux";
import { setSelectedPatient } from "@/app/store/slices/patientSlice";
import { AiOutlineEdit, AiOutlineDelete } from "react-icons/ai";
import { BiShow } from "react-icons/bi";
import Image from "next/image";
import TableImage from "@/public/dashboard/admin/team/TableImage.svg";
import { RootState } from "@/app/store/store";
import StaffModal from "@/app/components/dashboard/admin/team/modals/StaffModal";
import AddManagementTeamModal from "@/app/components/dashboard/admin/team/modals/AddManagementTeamModal";
import {
  setEditMode as setMedicalStaffEditMode,
  fetchMedicalStaffForEdit,
} from "@/app/store/slices/medicalStaffSlice";
import {
  setEditMode as setManagementTeamEditMode,
  getManagementTeamThunk,
  deleteManagementTeamThunk,
} from "@/app/store/slices/managementTeamSlice";
import { toast } from "react-toastify";
import EmptyList from "@/public/dashboard/patient/EmptyList.svg";
import { capitalizeFirst } from "@/app/utils/capitalizeFirst";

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

const PatientTable = styled.div`
  flex: 1;
  overflow-y: auto; /* Keep content scrollable */
  overflow-x: hidden;

  /* Hide scrollbar for Webkit browsers */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for Firefox */
  scrollbar-width: none;

  /* Hide scrollbar for IE and Edge */
  -ms-overflow-style: none;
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
  background-color: var(--color-secondary);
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
`;

const Centered = styled.div`
  display: flex;
  justify-content: center;
  padding-top:10em;
`;

const PatientInfo = styled.div`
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

const PatientDetails = styled.div``;

const PatientName = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

const PatientPhone = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

const AgeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Age = styled.span`
  font-size: 14px;
  color: #333;
`;

const GenderIcon = styled.span`
  color: #7e7e7e;
  font-size: 16px;
`;

const DOB = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

const DoctorAvatar = styled.div<{ bgColor: string }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${(props) => props.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 500;
  font-size: 12px;
`;

const DoctorName = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

const DoctorDesignation = styled.div`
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
      case "Active":
        return "#e8f5e8";
      case "Inactive":
        return "#ffeaea";
      case "Recovered":
        return "#e8f2ff";
      case "Under Treatment":
        return "#f3e8ff";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "Active":
        return "#2d5a2d";
      case "Inactive":
        return "#d32f2f";
      case "Recovered":
        return "#1976d2";
      case "Under Treatment":
        return "#7b1fa2";
      default:
        return "#666";
    }
  }};
`;

// Modal Styles following your existing UI theme
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 16px;
  border: 1px solid var(--stroke);
  min-width: 400px;
  max-width: 500px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
`;

const ModalHeader = styled.div`
  padding: 20px 24px 0 24px;
`;

const ModalTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

const ModalContent = styled.div`
  padding: 24px;
  text-align: center;
`;

const DeleteIcon = styled.div`
  margin-bottom: 16px;

  display: flex;
  justify-content: center;
`;

const DeleteMessage = styled.p`
  font-size: 16px;
  color: #333;
  margin: 0 0 12px 0;
  line-height: 1.5;
`;

const DeleteWarning = styled.p`
  font-size: 14px;
  color: #7e7e7e;
  margin: 0;
  line-height: 1.4;
`;

const ModalActions = styled.div`
  display: flex;
  gap: 12px;
  padding: 0 24px 24px 24px;
  justify-content: flex-end;
`;

const CancelButton = styled.button`
  background: transparent;
  border: 1px solid var(--stroke);
  color: #7e7e7e;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #f8f8f8;
    border-color: #ccc;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const DeleteButton = styled.button`
  background: #ef4444;
  border: 1px solid #ef4444;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #dc2626;
    border-color: #dc2626;
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

// Updated interface to handle image as array
interface MedicalStaff {
  id: string;
  fullName: string;
  image: string | string[]; // Can be string or array of strings
  category: string;
  department: string;
  status: string;
}

const TeamList = () => {
  const filters: string[] = ["All", "Active", "Inactive", "Recovered"];
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const router = useRouter();

  const dispatch = useDispatch();
  const medicalStaffState = useSelector(
    (state: RootState) => state.medicalStaff
  );

  const [medicalStaffList, setMedicalStaffList] = useState<MedicalStaff[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [staffToDelete, setStaffToDelete] = useState<MedicalStaff | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showStaffModal, setShowStaffModal] = useState(false);

  console.log(medicalStaffList);

  // TODO: Replace 'your_clinic_id_here' with the actual clinic ID
  const clinic = useSelector((state: RootState) => state.clinic.clinic);

  const clinicId = clinic?.data.id;

  const handleEditStaff = (staffId: string) => {
    if (typeof clinicId === "number") {
      // Make sure to set edit mode FIRST
      dispatch(setMedicalStaffEditMode({ enable: true, id: staffId }));
      console.log("🔍 TeamList: Set edit mode to true, staffId:", staffId);
      // Log Redux state immediately after dispatch
      console.log(
        "🔍 TeamList: Redux medicalStaffState after setEditMode:",
        medicalStaffState
      );

      console.log(
        "TeamList: Dispatching fetchMedicalStaffForEdit for clinicId:",
        clinicId,
        "staffId:",
        staffId
      );
      dispatch(
        fetchMedicalStaffForEdit({ clinicId: clinicId, staffId: staffId })
      );

      // Open the modal
      setShowStaffModal(true);
    } else {
      console.error("Clinic ID not available for editing staff.");
      toast.error("Clinic information not loaded. Cannot edit staff.");
    }
  };

  const fetchMedicalStaffData = async () => {
    if (typeof clinicId === "number") {
      try {
        setLoading(true);
        const response = await getMedicalStaff(clinicId.toString());

        const doctorsArray = Array.isArray(response)
          ? response
          : Array.isArray(response?.data?.data)
          ? response.data.data
          : [];

        setMedicalStaffList(doctorsArray);
        setError(null);
      } catch (err: any) {
        setError(err.message || "Failed to fetch medical staff.");
        setMedicalStaffList([]);
      } finally {
        setLoading(false);
      }
    } else {
      // Handle the case where clinicId is undefined (e.g., clinic data not yet loaded)
      setLoading(false);
      setError("Clinic ID not available. Please ensure clinic data is loaded.");
    }
  };

  useEffect(() => {
    fetchMedicalStaffData();
  }, [clinicId]); // Add clinicId to dependency array to re-fetch when it becomes available

  const handleRowClick = (patient: MedicalStaff) => {
    // dispatch(setSelectedPatient(patient)); // store full patient
    // router.push(`/dashboard/admin/patients/details/${patient.patientId}`);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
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

  // Updated function to handle image arrays
  const getAvatarSrc = (image?: string | string[]) => {
    // If no image, use default placeholder
    if (!image) return TableImage;

    let firstImage: string;

    // If image is an array, get the first image
    if (Array.isArray(image)) {
      if (image.length === 0) return TableImage;
      firstImage = image[0];
    } else {
      // If image is a string
      firstImage = image;
    }

    // If the image is already a data URL, use it directly
    if (firstImage.startsWith("data:")) {
      return firstImage;
    }

    // If it's a base64 string without data URL prefix, add it
    return `data:image/jpeg;base64,${firstImage}`;
  };

  const handleDeleteConfirm = async () => {
    if (!staffToDelete || typeof clinicId !== "number") return;

    setIsDeleting(true);
    setError(null);

    try {
      await deleteMedicalStaff(clinicId.toString(), staffToDelete.id);
      await fetchMedicalStaffData(); // Re-fetch the list after successful deletion
      setShowDeleteModal(false);
      setStaffToDelete(null);
    } catch (err: any) {
      setError(err.message || "Failed to delete medical staff.");
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredMedicalStaff = medicalStaffList.filter((staff) => {
    const matchesFilter =
      activeFilter === "All" ||
      staff.status.toLowerCase() === activeFilter.toLowerCase();
    const matchesSearch =
      staff.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <Wrapper>
      <TopRow>
        <HeadingText>Team List</HeadingText>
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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>
      </FilterRow>

      <PatientTable>
        <Table>
          <thead>
            <tr>
              <TableHeader>ID</TableHeader>
              <TableHeader>Team name</TableHeader>
              <TableHeader>Image</TableHeader>
              <TableHeader>Category</TableHeader>
              <TableHeader>Department</TableHeader>
              <TableHeader>Status</TableHeader>
              <TableHeader>Actions</TableHeader>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <TableData colSpan={7} style={{ textAlign: "center" }}>
                  Loading medical staff...
                </TableData>
              </tr>
            ) : error ? (
              <tr>
                <TableData
                  colSpan={7}
                  style={{ textAlign: "center", color: "red" }}
                >
                  Error: {error}
                </TableData>
              </tr>
            ) : filteredMedicalStaff.length === 0 ? (
              <tr>
                <TableData colSpan={7} style={{ textAlign: "center" }}>
                  <Centered>
                    <Image
                      src={EmptyList}
                      alt="No Data"
                      height={200}
                      width={200}
                    />
                  </Centered>
                </TableData>
              </tr>
            ) : (
              filteredMedicalStaff.map((staff, index) => (
                <TableRow
                  key={staff.id}
                  onClick={() => handleRowClick(staff)}
                  style={{ cursor: "pointer" }}
                >
                  <TableData>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#333",
                      }}
                    >
                      {staff.id}
                    </span>
                  </TableData>

                  <TableData>
                    <PatientInfo>
                      <PatientDetails>
                        <PatientName>{staff.fullName}</PatientName>
                      </PatientDetails>
                    </PatientInfo>
                  </TableData>

                  <TableData>
                    <Image
                      src={getAvatarSrc(staff.images)}
                      height={100}
                      width={100}
                      alt={staff.fullName}
                      style={{
                        borderRadius: "10%",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        // Fallback to default image if image fails to load
                        console.log(
                          `Image failed to load for ${staff.fullName}`
                        );
                        const target = e.target as HTMLImageElement;
                        target.src = TableImage.src || TableImage;
                      }}
                      onLoad={() => {
                        console.log(
                          `Image loaded successfully for ${staff.fullName}`
                        );
                      }}
                    />
                  </TableData>

                  <TableData>{staff.category}</TableData>

                  <TableData>{staff.department}</TableData>

                  <TableData>
                    <StatusBadge status={staff.status}>
                      {capitalizeFirst(staff.status)}
                    </StatusBadge>
                  </TableData>
                  <TableData
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "120px",
                    }}
                  >
                    <ActionButton
                      color="var(--color-highlight)"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRowClick(staff);
                      }}
                    >
                      <BiShow />
                    </ActionButton>

                    <ActionButton
                      color="var(--color-primary)"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditStaff(staff.id);
                      }}
                    >
                      <AiOutlineEdit />
                    </ActionButton>

                    <ActionButton
                      color="#ef4444"
                      onClick={(e) => {
                        e.stopPropagation();
                        setStaffToDelete(staff);
                        setShowDeleteModal(true);
                      }}
                    >
                      <AiOutlineDelete />
                    </ActionButton>
                  </TableData>
                </TableRow>
              ))
            )}
          </tbody>
        </Table>
      </PatientTable>
      {showDeleteModal && staffToDelete && (
        <ModalOverlay>
          <ModalContainer>
            <ModalHeader>
              <ModalTitle>Confirm Deletion</ModalTitle>
            </ModalHeader>
            <ModalContent>
              <DeleteIcon>
                {/* You can add a delete icon here, e.g., from react-icons */}
                <AiOutlineDelete size={48} color="#ef4444" />
              </DeleteIcon>
              <DeleteMessage>
                Are you sure you want to delete <b>{staffToDelete.fullName}</b>?
              </DeleteMessage>
              <DeleteWarning>
                This action cannot be undone. All associated data will be
                permanently removed.
              </DeleteWarning>
            </ModalContent>
            <ModalActions>
              <CancelButton
                onClick={() => {
                  setShowDeleteModal(false);
                  setStaffToDelete(null);
                }}
                disabled={isDeleting}
              >
                Cancel
              </CancelButton>
              <DeleteButton onClick={handleDeleteConfirm} disabled={isDeleting}>
                {isDeleting ? "Deleting..." : "Delete"}
              </DeleteButton>
            </ModalActions>
          </ModalContainer>
        </ModalOverlay>
      )}
      {showStaffModal && (
        <StaffModal
          isOpen={showStaffModal}
          currentModal="MedicalStaff"
          setCurrentModal={() => {}}
          onClose={() => setShowStaffModal(false)}
        />
      )}
    </Wrapper>
  );
};

export default TeamList;
