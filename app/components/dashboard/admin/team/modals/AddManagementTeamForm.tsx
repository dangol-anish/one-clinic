import React, { useState } from "react";
import { useForm } from "react-hook-form";
import styled from "@emotion/styled";
import { AiOutlineCheck, AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import { IoIosAdd } from "react-icons/io";

interface AddManagementTeamFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
  onShowManagementTeamPreview: (data: any) => void;
}

const steps = [
  { title: "Personal Info" },
  { title: "Role & Responsibilities" },
  { title: "Compensation" },
  { title: "Access & Security" },
];

// Styled components (same as AddMedicalStaffForm)
const Container = styled.div`
  width: 100%;
`;

const StepHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  padding: 1em;
`;

const StepItem = styled.div<{ active: boolean; completed: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: ${({ active, completed }) =>
    active || completed ? "var(--color-primary)" : "#c0bfc7"};
  font-weight: ${({ active }) => (active ? "700" : "600")};
  font-size: 12px;
`;

const StepCircle = styled.div<{ active: boolean; completed: boolean }>`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid
    ${({ active, completed }) =>
      active || completed ? "var(--color-primary)" : "#c0bfc7"};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
  background: #fff;
  color: ${({ active, completed }) =>
    active || completed ? "var(--color-primary)" : "#c0bfc7"};
`;

const StepLine = styled.div<{ completed: boolean }>`
  flex: 1;
  height: 2px;
  background: ${({ completed }) =>
    completed ? "var(--color-primary)" : "#c0bfc7"};
  margin: 0 8px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  background: white;
  padding: 1rem;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
`;

const FormRow = styled.div`
  display: flex;
  flex: 1;
  gap: 1em;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Label = styled.label`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 14px;
  font-weight: 400;
  line-height: 140%;
`;

const FormField = styled.input`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
`;

const SelectField = styled.select`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
`;

const SearchRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const SearchInputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 70%;
`;

const SearchIcon = styled(AiOutlineSearch)`
  position: absolute;
  left: 10px;
  color: #999;
`;

const SearchInput = styled.input`
  padding: 0.5rem 2.5rem 0.5rem 2rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
`;

const PlusIcon = styled(AiOutlinePlus)`
  position: absolute;
  right: 10px;
  cursor: pointer;
  color: var(--color-primary);
`;

const ToggleWrapper = styled.label`
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
`;

const ToggleCheckbox = styled.input`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + span {
    background-color: var(--color-primary);
  }

  &:checked + span:before {
    transform: translateX(24px);
  }
`;

const Slider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: 0.4s;
  border-radius: 34px;

  &:before {
    position: absolute;
    content: "";
    height: 20px;
    width: 20px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    transition: 0.4s;
    border-radius: 50%;
  }
`;

const TextArea = styled.textarea`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  resize: vertical;
  min-height: 120px;
`;

const BadgeContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const ScrollableBadgeContainer = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;

  scrollbar-width: thin;
  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #c0bfc7;
    border-radius: 3px;
  }
`;

const Badge = styled.span`
  background: var(--color-primary);
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const SelectableBadge = styled(Badge)<{ selected: boolean }>`
  cursor: pointer;
  background: white;
  color: ${({ selected }) => (selected ? "var(--color-primary)" : "#8B8B8B")};
  border: ${({ selected }) =>
    selected ? "1px solid var(--color-primary)" : "1px solid #8B8B8B"};
  transition: 0.2s;
  user-select: none;
  min-width: 120px;
  text-align: center;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  justify-content: flex-end;
`;

const Button = styled.button<{ variant: "primary" | "outline" }>`
  padding: 8px 16px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  border: 1px solid var(--color-primary);
  background-color: ${(props) =>
    props.variant === "primary" ? "var(--color-primary)" : "white"};
  color: ${(props) =>
    props.variant === "primary" ? "white" : "var(--color-primary)"};
`;

const UploadBox = styled.label`
  border-radius: 7.796px;
  border: 1px dashed var(--Highlight, #f59080);
  background: #fff8f2;
  margin-bottom: 0.5em;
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
  width: 230px;
  height: 150px;
  cursor: pointer;
`;

const UploadLabel = styled.div`
  font-size: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const AddContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 1em;
`;

const FormContent = styled.div`
  max-height: 400px;
  overflow-y: auto;
  padding-right: 8px;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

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

const ModalContent = styled.div`
  background: white;
  padding: 1rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 300px;
`;

const AddManagementTeamForm: React.FC<AddManagementTeamFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
  onShowManagementTeamPreview,
}) => {
  const { register, handleSubmit } = useForm();
  const [departments, setDepartments] = useState<string[]>([
    "Administration",
    "Finance",
    "Human Resources",
    "Operations",
    "IT",
    "Marketing",
  ]);
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newDepartment, setNewDepartment] = useState("");
  const [activeToggle, setActiveToggle] = useState(false);
  const [formData, setFormData] = useState<any>({});

  // System access permissions for management
  const [systemAccess, setSystemAccess] = useState([
    "Dashboard Access",
    "Staff Management",
    "Financial Reports",
    "Patient Records",
    "Appointment Management",
    "Inventory Management",
    "Analytics & Reports",
    "System Settings",
    "User Management",
    "Billing & Payments",
  ]);
  const [selectedAccess, setSelectedAccess] = useState<string[]>([]);

  const toggleAccess = (access: string) => {
    if (selectedAccess.includes(access)) {
      setSelectedAccess(selectedAccess.filter((a) => a !== access));
    } else {
      setSelectedAccess([...selectedAccess, access]);
    }
  };

  const handleAddDepartment = () => {
    if (newDepartment && !departments.includes(newDepartment)) {
      setDepartments([...departments, newDepartment]);
    }
    setShowModal(false);
    setNewDepartment("");
  };

  const handleSelectDepartment = (value: string) => {
    if (!selectedDepartments.includes(value)) {
      setSelectedDepartments([...selectedDepartments, value]);
    }
    setSearch("");
  };

  const handleNextStep = (data: any) => {
    const stepData = {
      ...data,
      departments: selectedDepartments,
      active: activeToggle,
    };
    setFormData((prev: any) => ({ ...prev, ...stepData }));
    onNext(stepData);
  };

  const handleFinalSubmitAndPreview = (data: any) => {
    const finalData = {
      ...formData,
      ...data,
      departments: selectedDepartments,
      active: activeToggle,
      systemAccess: selectedAccess,
    };

    setFormData(finalData);
    onShowManagementTeamPreview(finalData);
  };

  const isLastStep = currentStep === steps.length - 1;

  return (
    <Container>
      <StepHeader>
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <StepItem
              active={idx === currentStep}
              completed={idx < currentStep}
            >
              <StepCircle
                active={idx === currentStep}
                completed={idx < currentStep}
              >
                {idx < currentStep ? <AiOutlineCheck size={12} /> : idx + 1}
              </StepCircle>
              {step.title}
            </StepItem>
            {idx < steps.length - 1 && (
              <StepLine completed={idx < currentStep} />
            )}
          </React.Fragment>
        ))}
      </StepHeader>

      <Form>
        {currentStep === 0 && (
          <FormContent>
            <FormRow>
              <FormGroup>
                <Label>First Name</Label>
                <FormField
                  {...register("firstName", { required: true })}
                  placeholder="Enter first name"
                />
              </FormGroup>
              <FormGroup>
                <Label>Last Name</Label>
                <FormField
                  {...register("lastName", { required: true })}
                  placeholder="Enter last name"
                />
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Email</Label>
                <FormField
                  type="email"
                  {...register("email", { required: true })}
                  placeholder="Enter email address"
                />
              </FormGroup>
              <FormGroup>
                <Label>Phone</Label>
                <FormField
                  type="tel"
                  {...register("phone", { required: true })}
                  placeholder="Enter phone number"
                />
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Date of Birth</Label>
                <FormField
                  type="date"
                  {...register("dateOfBirth", { required: true })}
                />
              </FormGroup>
              <FormGroup>
                <Label>Gender</Label>
                <SelectField {...register("gender", { required: true })}>
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </SelectField>
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label>Address</Label>
              <TextArea
                {...register("address", { required: true })}
                placeholder="Enter complete address"
                rows={3}
              />
            </FormGroup>

            <FormRow>
              <FormGroup>
                <Label>LinkedIn Profile</Label>
                <FormField
                  {...register("linkedinProfile")}
                  placeholder="https://linkedin.com/in/username"
                />
              </FormGroup>
              <FormGroup>
                <Label>Nationality</Label>
                <FormField
                  {...register("nationality")}
                  placeholder="Enter nationality"
                />
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label>Upload Profile Photo</Label>
              <UploadBox htmlFor="upload-photo">
                <UploadLabel>
                  <AddContainer>
                    <IoIosAdd
                      size={24}
                      style={{
                        color: "white",
                        backgroundColor: "var(--color-highlight)",
                        width: "25px",
                        height: "25px",
                        borderRadius: "50%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    />
                  </AddContainer>
                  Upload Photo
                </UploadLabel>
                <input
                  id="upload-photo"
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                />
              </UploadBox>
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 1 && (
          <FormContent>
            <FormRow>
              <FormGroup>
                <Label>Employee ID</Label>
                <FormField
                  {...register("employeeId", { required: true })}
                  placeholder="Enter employee ID"
                />
              </FormGroup>
              <FormGroup>
                <Label>Position/Title</Label>
                <SelectField {...register("position", { required: true })}>
                  <option value="">Select Position</option>
                  <option value="ceo">Chief Executive Officer</option>
                  <option value="coo">Chief Operating Officer</option>
                  <option value="cfo">Chief Financial Officer</option>
                  <option value="hr-manager">HR Manager</option>
                  <option value="admin-manager">Admin Manager</option>
                  <option value="it-manager">IT Manager</option>
                  <option value="marketing-manager">Marketing Manager</option>
                  <option value="operations-manager">Operations Manager</option>
                  <option value="assistant-manager">Assistant Manager</option>
                  <option value="coordinator">Coordinator</option>
                </SelectField>
              </FormGroup>
            </FormRow>

            <FormGroup>
              <TopRow>
                <Label>Department</Label>
                <Label>Status</Label>
              </TopRow>
              <SearchRow>
                <SearchInputWrapper>
                  <SearchIcon size={16} />
                  <SearchInput
                    placeholder="Search or select department"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    list="departments"
                  />
                  <PlusIcon size={18} onClick={() => setShowModal(true)} />
                  <datalist id="departments">
                    {departments
                      .filter((d) =>
                        d.toLowerCase().includes(search.toLowerCase())
                      )
                      .map((dept) => (
                        <option key={dept} value={dept} />
                      ))}
                  </datalist>
                </SearchInputWrapper>
                <ToggleWrapper>
                  <ToggleCheckbox
                    type="checkbox"
                    checked={activeToggle}
                    onChange={() => setActiveToggle(!activeToggle)}
                  />
                  <Slider />
                </ToggleWrapper>
              </SearchRow>
              {search && departments.includes(search) && (
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSelectDepartment(search)}
                >
                  Add
                </Button>
              )}
              <BadgeContainer>
                {selectedDepartments.map((dept) => (
                  <Badge key={dept}>{dept}</Badge>
                ))}
              </BadgeContainer>
            </FormGroup>

            <FormRow>
              <FormGroup>
                <Label>Reporting Manager</Label>
                <SelectField {...register("reportingManager")}>
                  <option value="">Select Manager</option>
                  <option value="ceo">CEO</option>
                  <option value="coo">COO</option>
                  <option value="department-head">Department Head</option>
                </SelectField>
              </FormGroup>
              <FormGroup>
                <Label>Team Size</Label>
                <FormField
                  type="number"
                  {...register("teamSize")}
                  placeholder="Number of direct reports"
                />
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label>Job Responsibilities</Label>
              <TextArea
                {...register("responsibilities", { required: true })}
                placeholder="Describe key responsibilities and duties"
                rows={4}
              />
            </FormGroup>

            <FormGroup>
              <Label>Educational Background</Label>
              <TextArea
                {...register("education")}
                placeholder="Degree, certifications, and relevant qualifications"
                rows={3}
              />
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 2 && (
          <FormContent>
            <FormRow>
              <FormGroup>
                <Label>Joining Date</Label>
                <FormField
                  type="date"
                  {...register("joiningDate", { required: true })}
                />
              </FormGroup>
              <FormGroup>
                <Label>Employment Type</Label>
                <SelectField
                  {...register("employmentType", { required: true })}
                >
                  <option value="">Select Type</option>
                  <option value="fulltime">Full Time</option>
                  <option value="parttime">Part Time</option>
                  <option value="contract">Contract</option>
                  <option value="consultant">Consultant</option>
                </SelectField>
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Basic Salary</Label>
                <FormField
                  type="number"
                  {...register("basicSalary", { required: true })}
                  placeholder="Enter basic salary"
                />
              </FormGroup>
              <FormGroup>
                <Label>Currency</Label>
                <SelectField {...register("currency", { required: true })}>
                  <option value="">Select Currency</option>
                  <option value="usd">USD</option>
                  <option value="eur">EUR</option>
                  <option value="gbp">GBP</option>
                  <option value="npr">NPR</option>
                </SelectField>
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Performance Bonus (%)</Label>
                <FormField
                  type="number"
                  {...register("performanceBonus")}
                  placeholder="Annual performance bonus percentage"
                />
              </FormGroup>
              <FormGroup>
                <Label>Stock Options</Label>
                <FormField
                  type="number"
                  {...register("stockOptions")}
                  placeholder="Number of stock options"
                />
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label>Working Hours</Label>
              <FormRow>
                <FormGroup>
                  <Label>Start Time</Label>
                  <FormField
                    type="time"
                    {...register("startTime", { required: true })}
                  />
                </FormGroup>
                <FormGroup>
                  <Label>End Time</Label>
                  <FormField
                    type="time"
                    {...register("endTime", { required: true })}
                  />
                </FormGroup>
              </FormRow>
            </FormGroup>

            <FormGroup>
              <Label>Working Days</Label>
              <ScrollableBadgeContainer>
                {[
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ].map((day) => (
                  <SelectableBadge
                    key={day}
                    selected={selectedDepartments.includes(day)}
                    onClick={() => {
                      if (selectedDepartments.includes(day)) {
                        setSelectedDepartments(
                          selectedDepartments.filter((d) => d !== day)
                        );
                      } else {
                        setSelectedDepartments([...selectedDepartments, day]);
                      }
                    }}
                  >
                    {day.slice(0, 3)}
                  </SelectableBadge>
                ))}
              </ScrollableBadgeContainer>
            </FormGroup>

            <FormGroup>
              <Label>Benefits Package</Label>
              <TextArea
                {...register("benefits")}
                placeholder="Health insurance, retirement plans, vacation days, etc."
                rows={3}
              />
            </FormGroup>

            <FormRow>
              <FormGroup>
                <Label>Probation Period (Months)</Label>
                <FormField
                  type="number"
                  {...register("probationPeriod")}
                  placeholder="Duration in months"
                />
              </FormGroup>
              <FormGroup>
                <Label>Notice Period (Days)</Label>
                <FormField
                  type="number"
                  {...register("noticePeriod")}
                  placeholder="Required notice period"
                />
              </FormGroup>
            </FormRow>
          </FormContent>
        )}

        {currentStep === 3 && (
          <FormContent>
            <FormGroup>
              <Label>System Access Permissions</Label>
              <ScrollableBadgeContainer>
                {systemAccess.map((access) => (
                  <SelectableBadge
                    key={access}
                    selected={selectedAccess.includes(access)}
                    onClick={() => toggleAccess(access)}
                  >
                    {access}
                  </SelectableBadge>
                ))}
              </ScrollableBadgeContainer>
            </FormGroup>

            <FormRow>
              <FormGroup>
                <Label>Username</Label>
                <FormField
                  {...register("username", { required: true })}
                  placeholder="System username"
                />
              </FormGroup>
              <FormGroup>
                <Label>User Role</Label>
                <SelectField {...register("userRole", { required: true })}>
                  <option value="">Select Role</option>
                  <option value="admin">Administrator</option>
                  <option value="manager">Manager</option>
                  <option value="supervisor">Supervisor</option>
                  <option value="user">Standard User</option>
                </SelectField>
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Security Level</Label>
                <SelectField {...register("securityLevel", { required: true })}>
                  <option value="">Select Level</option>
                  <option value="high">High Security</option>
                  <option value="medium">Medium Security</option>
                  <option value="standard">Standard Security</option>
                </SelectField>
              </FormGroup>
              <FormGroup>
                <Label>Two-Factor Authentication</Label>
                <ToggleWrapper style={{ width: "auto", marginTop: "0.5rem" }}>
                  <ToggleCheckbox
                    type="checkbox"
                    checked={activeToggle}
                    {...register("twoFactorAuth")}
                  />
                  <Slider />
                </ToggleWrapper>
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Emergency Contact Name</Label>
                <FormField
                  {...register("emergencyContactName", { required: true })}
                  placeholder="Enter emergency contact name"
                />
              </FormGroup>
              <FormGroup>
                <Label>Emergency Contact Phone</Label>
                <FormField
                  type="tel"
                  {...register("emergencyContactPhone", { required: true })}
                  placeholder="Enter emergency contact phone"
                />
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Relationship</Label>
                <FormField
                  {...register("emergencyContactRelation", { required: true })}
                  placeholder="Relationship with emergency contact"
                />
              </FormGroup>
              <FormGroup>
                <Label>Background Check Status</Label>
                <SelectField {...register("backgroundCheck")}>
                  <option value="">Select Status</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="not-required">Not Required</option>
                </SelectField>
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label>Additional Notes</Label>
              <TextArea
                {...register("notes")}
                placeholder="Any additional information about the team member"
                rows={3}
              />
            </FormGroup>

            <FormGroup>
              <Label>Upload Documents</Label>
              <UploadBox htmlFor="upload-documents">
                <UploadLabel>
                  <AddContainer>
                    <IoIosAdd
                      size={24}
                      style={{
                        color: "white",
                        backgroundColor: "var(--color-highlight)",
                        width: "25px",
                        height: "25px",
                        borderRadius: "50%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    />
                  </AddContainer>
                  Upload Documents (Resume, Contracts, etc.)
                </UploadLabel>
                <input
                  id="upload-documents"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.png"
                  style={{ display: "none" }}
                />
              </UploadBox>
            </FormGroup>
          </FormContent>
        )}
      </Form>

      <ButtonGroup>
        {currentStep > 0 && (
          <Button
            type="button"
            variant="outline"
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            Back
          </Button>
        )}
        <Button
          type="button"
          variant="primary"
          onClick={() =>
            handleSubmit(
              isLastStep ? handleFinalSubmitAndPreview : handleNextStep
            )()
          }
        >
          {isLastStep ? "Submit" : "Next"}
        </Button>
      </ButtonGroup>

      {showModal && (
        <ModalOverlay>
          <ModalContent>
            <Label>Add Custom Department</Label>
            <FormField
              placeholder="Enter department name"
              value={newDepartment}
              onChange={(e) => setNewDepartment(e.target.value)}
            />
            <Button
              variant="primary"
              type="button"
              onClick={handleAddDepartment}
            >
              Add
            </Button>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
};

export default AddManagementTeamForm;
