
import React from "react";
import {
  UseFormRegister,
  Control,
  Controller,
  FieldErrors,
} from "react-hook-form";
import styled from "@emotion/styled";
import { IoIosAdd } from "react-icons/io";
import Image from "next/image";
import NepalFlag from "@/public/dashboard/admin/team/Nepal.svg";
import {
  FormGroup,
  FormRow,
  Label,
  FormField,
  SelectField,
  BadgeContainerSelect,
  BadgeSelect,
  PhoneInputWrapper,
  PhoneIcon,
  UploadBox,
  UploadLabel,
  AddContainer,
} from "../formStyles";

interface ManagementBasicInfoStepProps {
  register: UseFormRegister<any>;
  control: Control<any>;
  errors: FieldErrors<any>;
}

const roles = [
  { value: "receptionist", label: "Receptionist" },
  { value: "accountant", label: "Accountant" },
];

const genders = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "other", label: "Other" },
];

const ages = Array.from({ length: 63 }, (_, i) => ({
  value: (i + 18).toString(),
  label: (i + 18).toString(),
}));

const PhoneInput = styled(FormField)`
  padding-left: 40px;
`;

const ErrorText = styled.p`
    color: red;
    font-size: 12px;
`;

export const ManagementBasicInfoStep: React.FC<ManagementBasicInfoStepProps> = ({
  register,
  control,
  errors,
}) => {
  return (
    <>
      <FormRow>
        <FormGroup>
          <Label>Full Name</Label>
          <FormField
            {...register("fullName", { required: "Full name is required" })}
            placeholder="Enter full name"
          />
          {errors.fullName && <ErrorText>{errors.fullName.message?.toString()}</ErrorText>}
        </FormGroup>
      </FormRow>
      <FormRow>
        <FormGroup>
          <Label>Role</Label>
          <Controller
            name="role"
            control={control}
            rules={{ required: "Role is required" }}
            render={({ field }) => (
              <BadgeContainerSelect>
                {roles.map((role) => (
                  <BadgeSelect
                    key={role.value}
                    onClick={() => field.onChange(role.value)}
                    selected={field.value === role.value}
                  >
                    {role.label}
                  </BadgeSelect>
                ))}
              </BadgeContainerSelect>
            )}
          />
          {errors.role && <ErrorText>{errors.role.message?.toString()}</ErrorText>}
        </FormGroup>

        <FormGroup>
          <Label>Gender</Label>
          <Controller
            name="gender"
            control={control}
            rules={{ required: "Gender is required" }}
            render={({ field }) => (
              <SelectField {...field}>
                <option value="">Select gender</option>
                {genders.map((gender) => (
                  <option key={gender.value} value={gender.value}>
                    {gender.label}
                  </option>
                ))}
              </SelectField>
            )}
          />
          {errors.gender && <ErrorText>{errors.gender.message?.toString()}</ErrorText>}
        </FormGroup>

        <FormGroup>
          <Label>Age</Label>
          <Controller
            name="age"
            control={control}
            rules={{ required: "Age is required" }}
            render={({ field }) => (
              <SelectField {...field}>
                <option value="">Select age</option>
                {ages.map((age) => (
                  <option key={age.value} value={age.value}>
                    {age.label}
                  </option>
                ))}
              </SelectField>
            )}
          />
          {errors.age && <ErrorText>{errors.age.message?.toString()}</ErrorText>}
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup>
          <Label>Phone</Label>
          <PhoneInputWrapper>
            <PhoneIcon>
              <Image
                src={NepalFlag}
                alt="Nepal Flag"
                width={20}
                height={14}
              />
            </PhoneIcon>
            <PhoneInput
              type="tel"
              {...register("phoneNumber", {
                required: "Phone number is required",
              })}
              placeholder="Enter phone number"
            />
          </PhoneInputWrapper>
          {errors.phoneNumber && <ErrorText>{errors.phoneNumber.message?.toString()}</ErrorText>}
        </FormGroup>

        <FormGroup>
          <Label>Email</Label>
          <FormField
            type="email"
            {...register("email", { required: "Email is required" })}
            placeholder="Enter email address"
          />
          {errors.email && <ErrorText>{errors.email.message?.toString()}</ErrorText>}
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup>
          <Label>Department</Label>
          <FormField
            {...register("department", { required: "Department is required" })}
            placeholder="Enter department"
          />
          {errors.department && <ErrorText>{errors.department.message?.toString()}</ErrorText>}
        </FormGroup>

        <FormGroup>
          <Label>Address</Label>
          <FormField
            type="text"
            {...register("address", { required: "Address is required" })}
            placeholder="Enter address"
          />
          {errors.address && <ErrorText>{errors.address.message?.toString()}</ErrorText>}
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
            {...register("images")}
            style={{ display: "none" }}
          />
        </UploadBox>
      </FormGroup>
    </>
  );
};

export default ManagementBasicInfoStep;
