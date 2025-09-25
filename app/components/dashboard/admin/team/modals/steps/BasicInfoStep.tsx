import React, { useState } from "react";
import { Control, Controller, UseFormRegister } from "react-hook-form";
import Image from "next/image";
import NepalFlag from "@/public/dashboard/admin/team/Nepal.svg";
import { IoIosAdd } from "react-icons/io";
import { AiOutlineSearch } from "react-icons/ai";
import { toast } from "react-toastify";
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
  PhoneInput,
  UploadBox,
  TextArea,
  SearchBarContainer,
  SearchInput,
  BadgeContainer,
  Badge,
  BadgeCloseButton,
  ProfileImagePreviewWrapper,
  PreviewImage,
  RemoveImageButton,
} from "../formStyles";
import { BasicInfo } from "@/app/form/medicalStaffValidators";
import {
  convertFileToBase64Object,
  FileWithBase64,
} from "@/app/utils/fileUtils";

interface Props {
  register: UseFormRegister<any>;
  control: Control<any>;
  departments: string[];
  errors: any;
}

const roles = [
  { value: "doctor", label: "Doctor" },
  { value: "nurse", label: "Nurse" },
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

export const BasicInfoStep: React.FC<Props> = ({
  register,
  control,
  departments,
  errors,
}) => {
  const [hasUserUploadedPhoto, setHasUserUploadedPhoto] = useState(false);

  const handleProfilePhotoChange = async (
    file: File | null,
    onChange: (value: FileWithBase64 | null) => void
  ) => {
    if (!file) {
      onChange(null);
      setHasUserUploadedPhoto(false);
      return;
    }

    try {
      toast.info("Converting image to base64...", { autoClose: 1000 });
      const base64File = await convertFileToBase64Object(file);
      onChange(base64File);
      setHasUserUploadedPhoto(true);
      toast.success("Profile photo uploaded successfully!");
    } catch (error) {
      console.error("Error converting file to base64:", error);
      toast.error("Failed to process the image. Please try again.");
      onChange(null);
      setHasUserUploadedPhoto(false);
    }
  };

  return (
    <>
      <FormRow>
        <FormGroup>
          <Label htmlFor="firstName">Full Name</Label>
          <FormField
            id="firstName"
            {...register("basicInfo.firstName")}
            placeholder="Enter full name"
          />
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup>
          <Label>Role</Label>
          <Controller
            name="basicInfo.role"
            control={control}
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
        </FormGroup>

        <FormGroup>
          <Label htmlFor="gender">Gender</Label>
          <SelectField id="gender" {...register("basicInfo.gender")}>
            <option value="">Select gender</option>
            {genders.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </SelectField>
        </FormGroup>

        <FormGroup>
          <Label htmlFor="age">Age</Label>
          <SelectField id="age" {...register("basicInfo.age")}>
            <option value="">Select age</option>
            {ages.map((age) => (
              <option key={age.value} value={age.value}>
                {age.label}
              </option>
            ))}
          </SelectField>
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup>
          <Label htmlFor="phone">Phone</Label>
          <PhoneInputWrapper>
            <PhoneIcon>
              <Image src={NepalFlag} alt="Nepal Flag" width={20} height={14} />
            </PhoneIcon>
            <PhoneInput
              id="phone"
              type="tel"
              {...register("basicInfo.phone")}
              placeholder="Enter phone number"
            />
          </PhoneInputWrapper>
        </FormGroup>

        <FormGroup>
          <Label htmlFor="email">Email</Label>
          <FormField
            id="email"
            type="email"
            {...register("basicInfo.email")}
            placeholder="Enter email address"
          />
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup>
          <Label>Department</Label>
          <Controller
            name="basicInfo.departments"
            control={control}
            defaultValue={[]}
            render={({ field }) => (
              <>
                <SearchBarContainer>
                  <AiOutlineSearch size={18} style={{ color: "#7e7e7e" }} />
                  <SearchInput
                    placeholder="Select departments"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const value = (e.target as HTMLInputElement).value;
                        if (value && !field.value?.includes(value)) {
                          field.onChange([...(field.value || []), value]);
                          (e.target as HTMLInputElement).value = "";
                        }
                      }
                    }}
                  />
                </SearchBarContainer>
                <BadgeContainer>
                  {field.value?.map((dept: string) => (
                    <Badge key={dept}>
                      {dept}
                      <BadgeCloseButton
                        type="button"
                        onClick={() =>
                          field.onChange(
                            field.value.filter((d: string) => d !== dept)
                          )
                        }
                      >
                        &times;
                      </BadgeCloseButton>
                    </Badge>
                  ))}
                </BadgeContainer>
              </>
            )}
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="address">Address</Label>
          <FormField
            id="address"
            type="text"
            {...register("basicInfo.address")}
            placeholder="Enter address"
          />
        </FormGroup>
      </FormRow>

      <FormGroup>
        <Label htmlFor="upload-photo">Upload Profile Photo</Label>
                  <Controller
                    name="basicInfo.profilePhoto"
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <>
                        <UploadBox>
                          <IoIosAdd size={32} style={{ color: "var(--color-highlight)" }} />
                          Upload Photo
                          <input
                            id="upload-photo"
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0] || null;
                              handleProfilePhotoChange(file, onChange);
                            }}
                            style={{ display: "none" }}
                          />
                        </UploadBox>
                        {value?.base64 && (
                          <ProfileImagePreviewWrapper>
                            <PreviewImage src={`data:${value.type};base64,${value.base64}`} alt="Profile Preview" />
                                                <RemoveImageButton
                                                  type="button"
                                                  onClick={() => {
                                                    onChange(null);
                                                    setHasUserUploadedPhoto(false);
                                                  }}
                                                >
                                                  x
                                                </RemoveImageButton>                          </ProfileImagePreviewWrapper>
                        )}
                      </>
                    )}
                  />      </FormGroup>

      <FormGroup>
        <Label htmlFor="purpose">Purpose/Bio</Label>
        <TextArea
          id="purpose"
          {...register("basicInfo.purpose")}
          placeholder="Enter a brief bio or purpose"
          rows={3}
        />
      </FormGroup>
    </>
  );
};
