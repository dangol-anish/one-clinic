import styled from "@emotion/styled";

// Main Layout Components
export const Container = styled.span`
  @media (min-width: 768px) {
    background: white;
    display: flex;
    width: 90%;
    padding: 1em 0;
    gap: 1em;
  }
`;

export const LeftContainer = styled.span`
  @media (min-width: 768px) {
    width: 54%;
    display: flex;
    flex-direction: column;
    gap: 1em;
    max-height: 100vh;
  }
`;

export const TopPart = styled.span`
  padding: 1em;
  border: 1px solid var(--stroke);
  border-radius: 16px;
`;

export const BottomPart = styled.span`
  padding: 1em;
  border: 1px solid var(--stroke);
  border-radius: 16px;
`;

export const RightContainer = styled.span`
  @media (min-width: 768px) {
    width: 50%;
    border: 1px solid var(--stroke);
    padding: 1em;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }
`;

// Row Components
export const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const FilterRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const BottomRow = styled.div``;

export const BadgeRow = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

// Filter Components
export const FiltersContainer = styled.div`
  display: flex;
  gap: 0.5em;
  padding-top: 1em;
`;

interface FilterProps {
  active: boolean;
}

export const Filter = styled.div<FilterProps>`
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

// Text Components
export const HeadingText = styled.div`
  font-size: 20px;
  padding-bottom: 4px;
  padding-top: 0.5em;
`;

export const PatientDetails = styled.div`
  display: flex;
  gap: 1em;
`;

export const PatientCode = styled.div`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

export const PatientStatus = styled.div`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

export const AppointmentStatus = styled.div`
  color: var(--primary-004-aad, #004aad);
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  background: #e6edf7;
  padding: 4px 8px;
  border-radius: 12px;
`;

// Button Components
export const PrimaryButton = styled.div`
  font-size: var(--font-button-size);
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 16px;
  padding: 8px 12px;
  font-weight: var(--font-button-weight);
  border: 1px solid var(--btn-primary-bg);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: transparent;
    color: var(--btn-primary-bg);
    transform: translateY(-1px);
    box-shadow: 0 10px 25px var(--nav-bg);
  }
`;

export const AppointmentButton = styled.div`
  border: 1px solid var(--color-primary);
  padding: 8px 32px;
  border-radius: 12px;
  cursor: pointer;
  &:hover {
    background-color: var(--color-primary);
    color: white;
  }
`;

// Card Components
export const AppointmentCard = styled.div`
  display: flex;
  margin-top: 1em;
  align-items: center;
  justify-content: space-between;
  gap: 1em;
  border-bottom: 1px solid var(--stroke);
  padding-bottom: 1em;
`;

export const AppointmentDetails = styled.div`
  display: flex;
  gap: 0.1em;
  flex-direction: column;
  border-radius: 12px;
  border: 1px solid var(--stroke);
  padding: 0.5em;
  width: 250px;
`;

export const AppointmentCardDoctor = styled.div`
  display: flex;
  gap: 1em;
  border: 1px solid var(--stroke);
  padding: 0.5em;
  border-radius: 12px;
  background: var(--stroke);
  height: 120px;
`;

export const TreatmentCard = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 8px 12px;
  margin-bottom: 1em;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;

// Box Components
export const BoxSection = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1em;
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 1em;
`;

export const Box = styled.div<{ isEditable?: boolean }>`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  gap: 12px;
  cursor: ${(props) => (props.isEditable ? "pointer" : "default")};
  opacity: ${(props) => (props.isEditable ? 1 : 0.7)};
  transition: opacity 0.2s ease;

  &:hover {
    opacity: ${(props) => (props.isEditable ? 0.8 : 0.7)};
  }
`;

export const BoxWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.2em;
`;

export const BoxRowOne = styled.div`
  font-weight: 600;
`;

export const BoxRowTwo = styled.div`
  color: var(--text-secondary);
`;

export const BoxRowThree = styled.div`
  display: flex;
  gap: 8px;
`;

export const Badge = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 8px;
  padding: 2px 4px;
`;

// Form Components
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

export const FormRowOne = styled.div`
  display: flex;
  gap: 1em;
  width: 100%;
`;

export const FormRowTwo = styled.div`
  display: flex;
  gap: 1em;
`;

export const FormRowThree = styled.div``;

export const FormRowFour = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const FormRowFive = styled.div`
  display: flex;
  gap: 0.5em;
  flex-direction: column;
`;

export const Label = styled.label`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.3em;
`;

export const LabelBold = styled.label`
  display: flex;
  flex-direction: row;
  font-weight: 600;
`;

export const HealthLabel = styled.label`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

export const PinCode = styled.label`
  display: flex;
  gap: 0.5em;
`;

// Input Components
export const Input = styled.input<{ isEditable?: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 100%;
  outline: none;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};

  &:focus {
    border-color: ${(props) =>
      props.isEditable ? "var(--color-primary)" : "#ccc"};
  }
`;

export const InputSmall = styled.input<{ isEditable?: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 70px;
  outline: none;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};

  &:focus {
    border-color: ${(props) =>
      props.isEditable ? "var(--color-primary)" : "#ccc"};
  }
`;

export const InputWithFlagWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const InputWithFlag = styled(Input)`
  padding-left: 44px;
`;

export const FlagIcon = styled.div`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  z-index: 2;
  pointer-events: none;
`;

export const PinInput = styled.input<{ isEditable?: boolean }>`
  width: 40px;
  text-align: center;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
`;

export const BloodGroupInput = styled.input<{ isEditable?: boolean }>`
  padding: 4px 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 50px;
  height: 50px;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
`;

export const Select = styled.select<{ isEditable?: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  width: 100%;
  border-radius: 8px;
  outline: none;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "pointer" : "not-allowed")};

  &:focus {
    border-color: ${(props) =>
      props.isEditable ? "var(--color-primary)" : "#ccc"};
  }
`;

export const SelectSmall = styled.div`
  padding: 8px 12px;
  border: 1px solid #ccc;
  width: 20%;
  border-radius: 8px;
  outline: none;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "pointer" : "not-allowed")};

  &:focus {
    border-color: ${(props) =>
      props.isEditable ? "var(--color-primary)" : "#ccc"};
  }
`;

export const TextArea = styled.textarea<{ isEditable?: boolean }>`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
  resize: ${(props) => (props.isEditable ? "vertical" : "none")};

  &:focus {
    border-color: var(--color-primary);
    outline: none;
  }
`;

export const NotesTextArea = styled.textarea`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  min-height: 80px;
  resize: vertical;
  font-family: inherit;
  font-size: 14px;

  &:focus {
    border-color: var(--color-primary);
    outline: none;
  }
`;

// Health Problem Components
export const HealthProblemRow = styled.div``;

export const HealthProblemTitle = styled.div`
  display: flex;
`;

export const HealthProblemRowInner = styled.div`
  display: flex;
  gap: 1em;
`;

export const HealthIconContainer = styled.div<{
  isSelected: boolean;
  isEditable?: boolean;
}>`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: ${(props) => (props.isEditable ? "pointer" : "not-allowed")};
  padding: 8px;
  border-radius: 12px;
  background: ${(props) =>
    props.isSelected ? "var(--foundation)" : "transparent"};
  border: ${(props) =>
    props.isSelected
      ? "1px solid var(--color-primary)"
      : "1px solid transparent"};
  transition: all 0.2s ease;
  opacity: ${(props) => (props.isEditable ? 1 : 0.6)};

  &:hover {
    background: ${(props) =>
      props.isEditable ? "var(--foundation)" : "transparent"};
  }
`;

export const HealthIconImage = styled.img`
  width: 40px;
  height: 40px;
  margin-bottom: 4px;
`;

export const HealthIconLabel = styled.span<{ isSelected: boolean }>`
  font-size: 12px;
  color: ${(props) =>
    props.isSelected ? "var(--color-primary)" : "var(--text-secondary)"};
  font-weight: ${(props) => (props.isSelected ? "600" : "400")};
`;

// Treatment Components
export const TreatmentContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  margin-top: 1em;
`;

export const TreatmentTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const TreatmentTopRowOne = styled.div`
  display: flex;
  gap: 0.5em;
`;

export const TreatmentBottomRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const TreatmentDetails = styled.div``;

export const TreatmentName = styled.div``;

export const TreatmentDuration = styled.div`
  color: var(--color-highlight);
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
  display: flex;
  align-items: center;
`;

// Payment Components
export const PaymentDetails = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  gap: 0.5em;
`;

export const PaymentBox = styled.div`
  display: flex;
  gap: 0.5em;
  padding: 1em;
  border: 1px solid var(--stroke);
  border-radius: 16px;
`;

export const PaymentIcon = styled.div`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  aspect-ratio: 1/1;
  background: #e0f0ff;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
`;

export const PaymentInfo = styled.div``;

export const PaymentAmount = styled.div`
  color: #000;
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%;
`;

export const PaymentStatus = styled.div`
  color: #d20c0c;
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
`;

export const RightPayment = styled.div`
  display: flex;
  gap: 0.5em;
`;

export const Amount = styled.div`
  display: flex;
  align-items: center;
`;

export const Status = styled.div`
  color: #22c55e;
  background: #e9fff1;
  padding: 4px;
  border-radius: 8px;
`;

// Appointment Detail Components
export const ImageSection = styled.div``;

export const InfoContainer = styled.div``;

export const InfoContainerTop = styled.div`
  display: flex;
`;

export const InfoContainerDown = styled.div``;

export const AppointmentName = styled.div`
  color: #000;
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%;
`;

export const AppointmentLeft = styled.div``;

export const AppointmentRight = styled.div`
  display: flex;
  flex-direction: column;
`;

export const AppointmentDoctorName = styled.div`
  font-size: 14px;
`;

export const AppointmentDoctorSpecialty = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
`;

export const AppointmentDoctorDetails = styled.div`
  display: flex;
  font-size: 12px;
`;

export const AppointmentDoctorTime = styled.div`
  display: flex;
  font-size: 12px;
  color: var(--color-primary);
  align-items: center;
`;

export const AppointmentDoctorServed = styled.div`
  display: flex;
  align-items: center;
  padding-left: 0.5em;
  color: var(--color-primary);
`;

export const AppointmentBadge = styled.div`
  background: var(--color-secondary);
  padding: 0.5em 1em;
  border-radius: 12px;
  color: var(--color-primary);
  display: flex;
  gap: 0.5em;
`;

export const AppointmentDate = styled.div`
  color: var(--Primary-Color, #7c61a5);
  text-align: center;
  display: flex;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  align-items: center;
`;

export const AppointmentTime = styled.div`
  color: var(--Primary-Color, #7c61a5);
  text-align: center;
  display: flex;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  align-items: center;
`;

// Person Detail Components
export const PersonDetails = styled.div`
  display: flex;
  gap: 1em;
  justify-content: center;
`;

export const PersonAge = styled.div``;

export const PersonGender = styled.div<{ gender?: string }>`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 16px;
  color: ${({ gender }) => (gender === "female" ? "#e75480" : "#3498db")};
`;

export const PersonBloodGroup = styled.div``;

// Utility Components
export const Separator = styled.div`
  display: flex;
  gap: 1em;
`;

export const SectionBreaker = styled.div`
  display: flex;
  gap: 0.5em;
`;

export const IconWrapper = styled.div`
  border: 1px solid black;
  border-radius: 8px;
  padding: 2px;
`;

export const StatusCard = styled.div`
  padding: 4px;
  border: 1px solid var(--highlight);
  color: var(--highlight);
  border-radius: 8px;
`;

export const AddContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const DoctorName = styled.div``;

export const TextBottom = styled.div``;

export const SecText = styled.div`
  color: #cacaca;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
`;

export const CardBottomRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.2em;
  background: var(--color-secondary);
  padding: 2px;
  border-radius: 8px;
  color: var(--color-primary);
`;

// Status Badge Component
interface StatusBadgeProps {
  status: string;
}

export const StatusBadge = styled.span<StatusBadgeProps>`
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

// Upload Components
export const BottomUploadContainer = styled.div`
  display: flex;
  padding: 1em 0;
  gap: 0.5em;
  min-height: 100px;
  max-height: 300px;
`;

export const UploadBox = styled.label`
  border-radius: 7.796px;
  border: 1px dashed var(--Highlight, #f59080);
  background: #fff8f2;
  color: var(--Dark-Secondary-Text, #7e7e7e);
  text-align: center;
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 210px;
  height: 150px;
  cursor: pointer;
`;

export const UploadLabel = styled.div`
  font-size: 14px;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  justify-content: center;
  align-items: center;
`;

// Bottom Section Components
export const BottomBadges = styled.div``;

export const BottomTextContainer = styled.div``;

export const BottomButtonContainer = styled.div`
  padding-top: 1em;
`;

export const NotesLabel = styled.div`
  font-weight: 600;
`;

// Booked Details Components
export const BookedDetails = styled.div`
  color: #cacaca;
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-end;
`;

export const BookedPerson = styled.div`
  color: var(--text-343-f-52, #343f52);
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
`;

export const NoHealthProblemText = styled.div`
  color: var(--text-secondary);
  font-size: 14px;
  margin-top: 10px;
`;

export const ScrollableContainer = styled.div`
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera*/
  }
`;
