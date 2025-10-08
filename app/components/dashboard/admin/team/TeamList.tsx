// TeamList.tsx
import { useRouter } from "next/navigation";
import { useEffect, useState, useMemo } from "react";
import {
  AiOutlineSearch,
  AiOutlineEdit,
  AiOutlineDelete,
} from "react-icons/ai";
import { BiShow } from "react-icons/bi";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import TableImage from "@/public/dashboard/admin/team/TableImage.svg";
import EmptyList from "@/public/dashboard/patient/EmptyList.svg";
import { RootState } from "@/app/store/store";
import StaffModal from "@/app/components/dashboard/admin/team/modals/StaffModal";
import EditManagementTeamModal from "@/app/components/dashboard/admin/team/modals/EditManagementTeamModal";
import {
  setEditMode as setMedicalStaffEditMode,
  fetchMedicalStaffForEdit,
  deleteMedicalStaffThunk,
  fetchDoctorsByClinic,
} from "@/app/store/slices/medicalStaffSlice";
import {
  getManagementTeamThunk,
  deleteManagementTeamThunk,
  ManagementTeamMemberDto,
  fetchManagementTeamMemberForEdit,
  clearManagementTeamEditState,
} from "@/app/store/slices/managementTeamSlice";
import { capitalizeFirst } from "@/app/utils/capitalizeFirst";
import {
  SearchBarContainer,
  ActionButton,
  SearchInput,
  SearchButton,
  SearchIconWrapper,
  Wrapper,
  TopRow,
  HeadingText,
  LinkButton,
  FilterRow,
  FiltersContainer,
  Filter,
  PatientTable,
  Table,
  TableHeader,
  TableRow,
  TableData,
  Centered,
  PatientInfo,
  PatientDetails,
  PatientName,
  StatusBadge,
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  ModalTitle,
  ModalContent,
  DeleteIcon,
  DeleteMessage,
  DeleteWarning,
  ModalActions,
  CancelButton,
  DeleteButton,
} from "./TeamList.styles";

// Types
interface TeamMemberDisplayData {
  id: string;
  fullName: string;
  displayImage: string;
  displayCategory: string;
  displayDepartment: string;
  status: string;
  type: "medicalStaff" | "managementTeam";
}

interface MedicalStaff {
  id: string;
  fullName: string;
  images?: string | string[];
  category: string;
  department: string;
  status: string;
}

// Helper Functions
const getAvatarSrc = (image?: string | string[]): string => {
  if (!image) return (TableImage as any).src || TableImage;

  const firstImage = Array.isArray(image)
    ? image.length === 0
      ? ""
      : image[0]
    : image;

  if (!firstImage) return (TableImage as any).src || TableImage;

  // Case 1: Already a data URL or absolute HTTP/HTTPS URL
  if (firstImage.startsWith("data:") || firstImage.startsWith("http")) {
    return firstImage;
  }

  // Case 2: Raw base64 string (without "data:" prefix)
  // Heuristic: if it doesn't start with '/' and is relatively long, assume it's raw base64.
  // A more robust check would involve a regex for base64 characters.
  if (!firstImage.startsWith("/") && firstImage.length > 100) {
    return `data:image/jpeg;base64,${firstImage}`;
  }

  // Before treating as a relative path, check if it looks like one.
  const isPathLike = firstImage.includes("/") || firstImage.includes(".");
  if (!isPathLike) {
    return (TableImage as any).src || TableImage;
  }

  // Case 3: Relative path (starts with '/' or is a path like 'management-team/...')
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token") || sessionStorage.getItem("token")
      : null;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  if (baseUrl) {
    let path = firstImage;
    // Ensure path doesn't start with a slash if baseUrl already has one, or vice-versa
    if (baseUrl.endsWith("/") && path.startsWith("/")) {
      path = path.substring(1);
    } else if (!baseUrl.endsWith("/") && !path.startsWith("/")) {
      path = `/${path}`;
    }

    let constructedUrl = `${baseUrl}${path}`;

    // If the image path doesn't already contain a known API or uploads prefix, add /api/
    if (!path.startsWith("/api/") && !path.startsWith("/uploads/")) {
      constructedUrl = `${baseUrl}/uploads${path}`;
    }

    console.log(`${constructedUrl}${token ? `?token=${token}` : ""}`);
    return `${constructedUrl}${token ? `?token=${token}` : ""}`;
  }

  // Fallback: If no base URL and not a recognized format, return as is.
  return firstImage;
};

const transformMedicalStaffToDisplayData = (
  staff: MedicalStaff
): TeamMemberDisplayData => ({
  id: `medicalStaff-${staff.id}`,
  fullName: staff.fullName,
  displayImage: getAvatarSrc(staff.images),
  displayCategory: staff.category,
  displayDepartment: staff.department,
  status: staff.status,
  type: "medicalStaff",
});

const transformManagementTeamToDisplayData = (
  member: ManagementTeamMemberDto
): TeamMemberDisplayData => {
  const department =
    Array.isArray(member.department) && member.department.length > 0
      ? member.department[0]
      : "";

  return {
    id: `managementTeam-${member.id.toString()}`,
    fullName: member.fullName,
    displayImage: getAvatarSrc(member.images),
    displayCategory: member.role,
    displayDepartment: department,
    status: member.status,
    type: "managementTeam",
  };
};

const TeamList = () => {
  const filters: string[] = ["All", "Active", "Inactive", "Recovered"];
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [staffToDelete, setStaffToDelete] =
    useState<TeamMemberDisplayData | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showEditManagementTeamModal, setShowEditManagementTeamModal] = useState(false);

  const router = useRouter();
  const dispatch = useDispatch();

  // Redux Selectors
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicId = clinic?.data.id;

  const medicalStaffDoctors = useSelector(
    (state: RootState) => state.medicalStaff.doctors
  );
  const medicalStaffStatus = useSelector(
    (state: RootState) => state.medicalStaff.status
  );
  const medicalStaffError = useSelector(
    (state: RootState) => state.medicalStaff.error
  );

  const managementTeamMembers = useSelector(
    (state: RootState) => state.managementTeam.managementTeamMembers
  );
  const managementTeamStatus = useSelector(
    (state: RootState) => state.managementTeam.status
  );
  const managementTeamError = useSelector(
    (state: RootState) => state.managementTeam.error
  );
  const isEditingManagementTeam = useSelector(
    (state: RootState) => state.managementTeam.isEditingManagementTeam
  );

  // Combined Team List
  const combinedTeamList = useMemo(() => {
    const transformedMedicalStaff = medicalStaffDoctors.map(
      transformMedicalStaffToDisplayData
    );
    const transformedManagementTeam = managementTeamMembers.map(
      transformManagementTeamToDisplayData
    );
    return [...transformedMedicalStaff, ...transformedManagementTeam];
  }, [medicalStaffDoctors, managementTeamMembers]);

  const loading =
    medicalStaffStatus === "loading" || managementTeamStatus === "loading";
  const error = medicalStaffError || managementTeamError;

  // Filtered Team Members
  const filteredTeamMembers = useMemo(() => {
    return combinedTeamList.filter((member) => {
      const matchesFilter =
        activeFilter === "All" ||
        member.status.toLowerCase() === activeFilter.toLowerCase();
      const matchesSearch =
        member.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (member.displayDepartment || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        member.displayCategory.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [combinedTeamList, activeFilter, searchTerm]);

  // Fetch Data on Mount
  useEffect(() => {
    if (typeof clinicId === "number") {
      dispatch(fetchDoctorsByClinic(clinicId));
      dispatch(getManagementTeamThunk(clinicId.toString()));
    }
  }, [clinicId, dispatch]);

  // Log all images when data changes
  useEffect(() => {
    const medicalStaff = combinedTeamList.filter(
      (member) => member.type === "medicalStaff"
    );
    if (medicalStaff.length > 0) {
      console.log("--- Medical Staff Image Debug ---");
      console.log(
        "Raw medical staff from store:",
        medicalStaffDoctors.map((s) => ({
          id: s.id,
          fullName: s.fullName,
          image: s.image,
        }))
      );
      console.log(
        "Processed medical staff for display:",
        medicalStaff.map((m) => ({
          id: m.id,
          fullName: m.fullName,
          displayImage: m.displayImage,
        }))
      );
      console.log("--- End of Debug ---");
    }
  }, [combinedTeamList, medicalStaffDoctors]);

  // Handlers
  const handleRowClick = (staff: TeamMemberDisplayData) => {
    // Implement navigation or detail view logic
  };

  const handleEditStaff = async (
    staffId: string,
    staffType: "medicalStaff" | "managementTeam"
  ) => {
    if (typeof clinicId !== "number") {
      console.error("Clinic ID not available for editing staff.");
      toast.error("Clinic information not loaded. Cannot edit staff.");
      return;
    }

    const id = staffId.split("-")[1]; // Extract actual ID

    if (staffType === "medicalStaff") {
      dispatch(setMedicalStaffEditMode({ enable: true, id: id }));
      dispatch(
        fetchMedicalStaffForEdit({ clinicId: clinicId, staffId: id })
      );
      setShowStaffModal(true);
    } else if (staffType === "managementTeam") {
      console.log("Dispatching fetchManagementTeamMemberForEdit for clinicId:", clinicId.toString(), "memberId:", id);
      await dispatch(
        fetchManagementTeamMemberForEdit({ clinicId: clinicId.toString(), memberId: id })
      );
      console.log("fetchManagementTeamMemberForEdit dispatched.");
      setShowEditManagementTeamModal(true);
    }
  };

  const handleCloseEditManagementTeamModal = () => {
    setShowEditManagementTeamModal(false);
    dispatch(clearManagementTeamEditState());
  };

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement>,
    memberName: string
  ) => {
    const target = e.target as HTMLImageElement;
    const fallbackSrc = TableImage.src;

    // Prevent an infinite loop if the fallback image is already set and still failing.
    if (fallbackSrc && target.src.endsWith(fallbackSrc)) {
      return;
    }

    console.error(`❌ Image failed to load for ${memberName}`);
    console.error("  - Failed URL:", target.src);

    if (fallbackSrc) {
      target.src = fallbackSrc;
    }
  };

  const handleImageLoad = (memberName: string, src:string) => {};

  const handleDeleteConfirm = async () => {
    if (!staffToDelete || typeof clinicId !== "number") {
      toast.error("Cannot delete staff. Required information is missing.");
      return;
    }

    setIsDeleting(true);
    const { id: prefixedId, type, fullName } = staffToDelete;
    const id = prefixedId.split("-")[1];

    try {
      if (type === "managementTeam") {
        await dispatch(
          deleteManagementTeamThunk({ clinicId: clinicId.toString(), memberId: id })
        ).unwrap();
        toast.success(`Management team member ${fullName} deleted successfully.`);
      } else if (type === "medicalStaff") {
        await dispatch(
          deleteMedicalStaffThunk({ clinicId: clinicId.toString(), staffId: id })
        ).unwrap();
        toast.success(`Medical staff member ${fullName} deleted successfully.`);
      } else {
        throw new Error("Unknown member type for deletion.");
      }
    } catch (error: any) {
      console.error("Deletion failed:", error);
      const errorMessage =
        error.message || `Failed to delete ${fullName}. Please try again.`;
      toast.error(errorMessage);
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
      setStaffToDelete(null);
    }
  };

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
                  Loading team members...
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
            ) : filteredTeamMembers.length === 0 ? (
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
              filteredTeamMembers.map((member) => (
                <TableRow
                  key={member.id}
                  onClick={() => handleRowClick(member)}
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
                      {member.id}
                    </span>
                  </TableData>

                  <TableData>
                    <PatientInfo>
                      <PatientDetails>
                        <PatientName>{member.fullName}</PatientName>
                      </PatientDetails>
                    </PatientInfo>
                  </TableData>

                  <TableData>
                    <Image
                      src={member.displayImage}
                      height={100}
                      width={100}
                      alt={member.fullName}
                      style={{
                        borderRadius: "10%",
                        objectFit: "cover",
                      }}
                      onError={(e) => handleImageError(e, member.fullName)}
                      onLoad={() =>
                        handleImageLoad(member.fullName, member.displayImage)
                      }
                    />
                  </TableData>

                  <TableData>{member.displayCategory}</TableData>

                  <TableData>{member.displayDepartment}</TableData>

                  <TableData>
                    <StatusBadge status={member.status}>
                      {capitalizeFirst(member.status)}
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
                        handleRowClick(member);
                      }}
                    >
                      <BiShow />
                    </ActionButton>

                    <ActionButton
                      color="var(--color-primary)"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditStaff(member.id, member.type);
                      }}
                    >
                      <AiOutlineEdit />
                    </ActionButton>

                    <ActionButton
                      color="#ef4444"
                      onClick={(e) => {
                        e.stopPropagation();
                        setStaffToDelete(member);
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

      {showEditManagementTeamModal && isEditingManagementTeam && (
        <EditManagementTeamModal
          isOpen={showEditManagementTeamModal}
          onClose={handleCloseEditManagementTeamModal}
        />
      )}
    </Wrapper>
  );
};

export default TeamList;
