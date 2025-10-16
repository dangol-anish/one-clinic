import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import * as S from "./BankDetailsModal.styles";
import { IoIosAdd } from "react-icons/io";
import { fileToBase64 } from "@/app/utils/fileUtils";

interface BankDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BankDetailsFormData) => void;
}

const BankDetailsSchema = z.object({
  bankName: z.string().min(1, "Bank Name is required"),
  bankAccountNumber: z
    .string()
    .min(1, "Bank Account Number is required")
    .regex(/^[0-9]+$/, "Bank Account Number must contain only numbers"),
  bankHolderName: z.string().min(1, "Bank Holder Name is required"),
  branchAddress: z.string().min(1, "Branch Address is required"),
  qrImage: z
    .any()
    .refine((val) => val instanceof File, "QR Image is required")
    .refine((val) => val && val.size > 0, "QR Image is required"),
});

type BankDetailsFormData = z.infer<typeof BankDetailsSchema>;

const BankDetailsModal: React.FC<BankDetailsModalProps> = ({
  isOpen,
  onClose,
  onSubmit: parentOnSubmit,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<BankDetailsFormData>({
    resolver: zodResolver(BankDetailsSchema),
  });

  const handleClose = () => {
    reset(); // Reset the form
    onClose(); // Call the original onClose prop
  };

  const handleQrImageChange = async (
    file: File | null,
    onChange: (value: any) => void
  ) => {
    onChange(file);
  };

  const onSubmit = async (data: BankDetailsFormData) => {
    let qrImageBase64: string | undefined;
    if (data.qrImage) {
      qrImageBase64 = await fileToBase64(data.qrImage);
    }

    // Call the onSubmit prop from the parent component and await its completion
    await parentOnSubmit({ ...data, qrImage: qrImageBase64 });
    // The success toast is handled by the parent's onSubmit (handleSaveBankDetails)
    // Only close the modal and reset the form here.
    handleClose();
  };

  const onError = (errors: any) => {
    console.error("Form validation errors:", errors);
    Object.values(errors).forEach((error: any) => {
      if (error.message) {
        toast.error(error.message); // Display toast for each error
      }
    });
  };

  if (!isOpen) return null;

  return (
    <S.ModalOverlay onClick={handleClose}>
      <S.ModalContent onClick={(e) => e.stopPropagation()}>
        <S.ModalInner>
          <S.Form
            id="bankDetailsForm"
            onSubmit={handleSubmit(onSubmit, onError)}
          >
            <S.ModalHeader>
              <S.ModalTitle>Add Bank Details</S.ModalTitle>
              <S.CloseButton onClick={handleClose}>&times;</S.CloseButton>
            </S.ModalHeader>
            <S.FormGroup>
              <S.Label htmlFor="bankName">Bank Name</S.Label>
              <S.Input
                id="bankName"
                {...register("bankName")}
                placeholder="Bank name"
              />
            </S.FormGroup>

            <S.FormGroup>
              <S.Label htmlFor="bankAccountNumber">Bank Account Number</S.Label>
              <S.Input
                id="bankAccountNumber"
                type="number"
                {...register("bankAccountNumber")}
                placeholder="098765434567897"
              />
            </S.FormGroup>

            <S.FormGroup>
              <S.Label htmlFor="bankHolderName">Bank Holder Name</S.Label>
              <S.Input
                id="bankHolderName"
                {...register("bankHolderName")}
                placeholder="Lasta Maharjan"
              />
            </S.FormGroup>

            <S.FormGroup>
              <S.Label htmlFor="branchAddress">Branch Address</S.Label>
              <S.Input
                id="branchAddress"
                {...register("branchAddress")}
                placeholder="Sundhara, Kathmandu"
              />
            </S.FormGroup>

            <S.FormGroup>
              <S.LabelBig htmlFor="qrImage">Upload QR Image</S.LabelBig>
              <Controller
                name="qrImage"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <>
                    <S.UploadBox htmlFor="qr-image-upload">
                      <S.UploadLabel>
                        <S.AddContainer>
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
                        </S.AddContainer>
                        Upload QR
                      </S.UploadLabel>
                      <input
                        id="qr-image-upload"
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0] || null;
                          handleQrImageChange(file, onChange);
                        }}
                        style={{ display: "none" }}
                      />
                    </S.UploadBox>
                    {value && <S.SuccessText>QR Image Uploaded!</S.SuccessText>}
                  </>
                )}
              />
            </S.FormGroup>
          </S.Form>
          <S.ButtonGroup>
            <S.CancelButton type="button" onClick={onClose}>
              Cancel
            </S.CancelButton>
            <S.SaveButton type="submit" form="bankDetailsForm">
              Save
            </S.SaveButton>
          </S.ButtonGroup>{" "}
        </S.ModalInner>
      </S.ModalContent>
    </S.ModalOverlay>
  );
};

export default BankDetailsModal;
