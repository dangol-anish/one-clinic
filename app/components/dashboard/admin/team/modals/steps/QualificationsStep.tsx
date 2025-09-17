"use client";

import React, { useEffect } from "react";
import {
  Control,
  Controller,
  FieldErrors,
  UseFormRegister,
} from "react-hook-form";
import { IoIosAdd } from "react-icons/io";
import { AiOutlineSearch } from "react-icons/ai";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { convertFilesToBase64, FileWithBase64 } from "@/app/utils/fileUtils";
import {
  FormGroup,
  FormRow,
  Label,
  FormField,
  UploadBox,
  SearchBarContainer,
  SearchInput,
  BadgeContainer,
  Badge,
  BadgeCloseButton,
} from "../formStyles";
import { Qualifications } from "@/app/form/medicalStaffValidators";

interface Props {
  register: UseFormRegister<any>;
  errors: FieldErrors<Qualifications>;
  control: Control<any>;
}

const MultiSelectInput = ({
  field,
  placeholder,
}: {
  field: any;
  placeholder: string;
}) => (
  <>
    <SearchBarContainer>
      <AiOutlineSearch size={18} style={{ color: "#7e7e7e" }} />
      <SearchInput
        placeholder={placeholder}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            const value = (e.target as HTMLInputElement).value.trim();
            if (value && !(field.value || []).includes(value)) {
              field.onChange([...(field.value || []), value]);
              (e.target as HTMLInputElement).value = "";
            }
          }
        }}
      />
    </SearchBarContainer>
    <BadgeContainer>
      {/* Handle case where field.value might be undefined/null */}
      {(field.value || []).map((item: string) => (
        <Badge key={item}>
          {item}
          <BadgeCloseButton
            type="button"
            onClick={() =>
              field.onChange(
                (field.value || []).filter((v: string) => v !== item)
              )
            }
          >
            &times;
          </BadgeCloseButton>
        </Badge>
      ))}
    </BadgeContainer>
  </>
);
export const QualificationsStep: React.FC<Props> = ({
  register,
  errors,
  control,
}) => {
  // ✅ show validation errors via toast
  useEffect(() => {
    const showError = (msg?: string) => msg && toast.error(msg);

    showError(errors.degrees?.message as string);
    showError(errors.specializations?.message as string);
    showError(errors.nmc?.message as string);
    showError(errors.experience?.message as string);
    showError(errors.patientsServed?.message as string);
    showError(errors.department?.message as string);

    // documents could be object/array, so cast defensively
    const docsError = errors.documents as any;
    if (docsError?.message) {
      toast.error(docsError.message);
    }
  }, [errors]);

  return (
    <>
      <FormGroup>
        <Label>Degrees/Qualifications</Label>
        <Controller
          name="qualifications.degrees"
          control={control}
          // REMOVE defaultValue={[]} - let form handle defaults
          render={({ field }) => (
            <MultiSelectInput
              field={field}
              placeholder="Type a degree and press Enter"
            />
          )}
        />
      </FormGroup>

      <FormGroup>
        <Label>Specializations</Label>
        <Controller
          name="qualifications.specializations"
          control={control}
          // REMOVE defaultValue={[]} - let form handle defaults
          render={({ field }) => (
            <MultiSelectInput
              field={field}
              placeholder="Type a specialization and press Enter"
            />
          )}
        />
      </FormGroup>

      <FormRow>
        <FormGroup>
          <Label htmlFor="nmc">NMC Number</Label>
          <FormField
            id="nmc"
            {...register("qualifications.nmc", {
              setValueAs: (value) => (value === "" ? "" : String(value)),
            })}
            placeholder="12345"
          />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="experience">Experience (Years)</Label>
          <FormField
            id="experience"
            type="number"
            {...register("qualifications.experience", {
              setValueAs: (value) =>
                value === "" || value === null || value === undefined
                  ? ""
                  : String(value),
            })}
            placeholder="e.g., 5"
          />
        </FormGroup>
      </FormRow>

      <FormRow>
        <FormGroup>
          <Label htmlFor="patientsServed">Patients Served</Label>
          <FormField
            id="patientsServed"
            type="number"
            {...register("qualifications.patientsServed", {
              setValueAs: (value) =>
                value === "" || value === null || value === undefined
                  ? ""
                  : String(value),
            })}
            placeholder="e.g., 1000"
          />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="department">Department</Label>
          <FormField
            id="department"
            {...register("qualifications.department", {
              setValueAs: (value) => (value === "" ? "" : String(value)),
            })}
            placeholder="e.g., Cardiology"
          />
        </FormGroup>
      </FormRow>

      <FormGroup>
        <Label htmlFor="upload-documents">Upload Documents</Label>
        <Controller
          name="qualifications.documents"
          control={control}
          // REMOVE any defaultValue - let form handle defaults
          render={({ field: { onChange, value } }) => (
            <UploadBox>
              <IoIosAdd size={32} style={{ color: "var(--color-highlight)" }} />
              Upload Degrees, Certificates, etc.
              <input
                id="upload-documents"
                type="file"
                multiple
                accept="image/*,.pdf,.doc,.docx"
                onChange={async (e) => {
                  const files = e.target.files;
                  if (files) {
                    const filesArray = Array.from(files);

                    // ✅ Convert files to FileWithBase64[]
                    const base64Files: FileWithBase64[] =
                      await convertFilesToBase64(filesArray);

                    // ✅ Append or set in form state
                    if (value && Array.isArray(value)) {
                      onChange([...value, ...base64Files]);
                    } else {
                      onChange(base64Files);
                    }
                  }
                }}
                style={{ display: "none" }}
              />
              {value && Array.isArray(value) && value.length > 0 && (
                <div style={{ marginTop: "10px" }}>
                  <p>
                    <strong>Selected files ({value.length}):</strong>
                  </p>
                  {value.map((file: FileWithBase64, index: number) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "5px 0",
                        borderBottom: "1px solid #eee",
                      }}
                    >
                      {/* Show file name */}
                      <span style={{ fontSize: "0.9em" }}>{file.name}</span>

                      <button
                        type="button"
                        onClick={() => {
                          const newFiles = value.filter((_, i) => i !== index);
                          onChange(newFiles.length > 0 ? newFiles : undefined);
                        }}
                        style={{
                          background: "#ff4444",
                          color: "white",
                          border: "none",
                          borderRadius: "50%",
                          width: "20px",
                          height: "20px",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </UploadBox>
          )}
        />
      </FormGroup>

      {/* Toast Container for this step */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};
