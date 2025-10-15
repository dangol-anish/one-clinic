import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import * as S from "./BankDetailsModal.styles";
import { IoIosAdd } from "react-icons/io";

interface BankDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BankDetailsSchema = z.object({
  bankName: z.string().min(1, "Bank Name is required"),
  bankAccountNumber: z.string().min(1, "Bank Account Number is required"),
  bankHolderName: z.string().min(1, "Bank Holder Name is required"),
  branchAddress: z.string().min(1, "Branch Address is required"),
  qrImage: z.any().optional(),
});

type BankDetailsFormData = z.infer<typeof BankDetailsSchema>;

const BankDetailsModal: React.FC<BankDetailsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<BankDetailsFormData>({
    resolver: zodResolver(BankDetailsSchema),
  });

  const [qrImagePreview, setQrImagePreview] = useState<string | null>(null);

  const handleQrImageChange = async (
    file: File | null,
    onChange: (value: any) => void
  ) => {
    if (!file) {
      onChange(null);
      setQrImagePreview(null);
      return;
    }

    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setQrImagePreview(base64String);
        onChange(file);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error converting file to base64:", error);
      onChange(null);
      setQrImagePreview(null);
    }
  };

  const onSubmit = (data: BankDetailsFormData) => {
    console.log("Bank Details Submitted:", data);
    toast.success("Bank details saved successfully!");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <S.ModalOverlay onClick={onClose}>
      <S.ModalContent onClick={(e) => e.stopPropagation()}>
        <S.ModalInner>
          <S.Form onSubmit={handleSubmit(onSubmit)}>
            <S.ModalHeader>
              <S.ModalTitle>Add Bank Details</S.ModalTitle>
              <S.CloseButton onClick={onClose}>&times;</S.CloseButton>
            </S.ModalHeader>
            <S.FormGroup>
              <S.Label htmlFor="bankName">Bank Name</S.Label>
              <S.Input
                id="bankName"
                {...register("bankName")}
                placeholder="Bank name"
              />
              {errors.bankName && (
                <S.ErrorMessage>{errors.bankName.message}</S.ErrorMessage>
              )}
            </S.FormGroup>

            <S.FormGroup>
              <S.Label htmlFor="bankAccountNumber">Bank Account Number</S.Label>
              <S.Input
                id="bankAccountNumber"
                {...register("bankAccountNumber")}
                placeholder="098765434567897"
              />
              {errors.bankAccountNumber && (
                <S.ErrorMessage>
                  {errors.bankAccountNumber.message}
                </S.ErrorMessage>
              )}
            </S.FormGroup>

            <S.FormGroup>
              <S.Label htmlFor="bankHolderName">Bank Holder Name</S.Label>
              <S.Input
                id="bankHolderName"
                {...register("bankHolderName")}
                placeholder="Lasta Maharjan"
              />
              {errors.bankHolderName && (
                <S.ErrorMessage>{errors.bankHolderName.message}</S.ErrorMessage>
              )}
            </S.FormGroup>

            <S.FormGroup>
              <S.Label htmlFor="branchAddress">Branch Address</S.Label>
              <S.Input
                id="branchAddress"
                {...register("branchAddress")}
                placeholder="Sundhara, Kathmandu"
              />
              {errors.branchAddress && (
                <S.ErrorMessage>{errors.branchAddress.message}</S.ErrorMessage>
              )}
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
                    {qrImagePreview && (
                      <S.ProfileImagePreviewWrapper>
                        <S.PreviewImage
                          src={qrImagePreview}
                          alt="QR Code Preview"
                          width={230}
                          height={150}
                        />
                        <S.RemoveImageButton
                          type="button"
                          onClick={() => {
                            onChange(null);
                            setQrImagePreview(null);
                            const input = document.getElementById(
                              "qr-image-upload"
                            ) as HTMLInputElement;
                            if (input) {
                              input.value = "";
                            }
                          }}
                        >
                          x
                        </S.RemoveImageButton>
                      </S.ProfileImagePreviewWrapper>
                    )}
                  </>
                )}
              />
              {errors.qrImage && (
                <S.ErrorMessage>
                  {typeof errors.qrImage.message === "string" &&
                    errors.qrImage.message}
                </S.ErrorMessage>
              )}
            </S.FormGroup>
          </S.Form>
          <S.ButtonGroup>
            <S.CancelButton type="button" onClick={onClose}>
              Cancel
            </S.CancelButton>
            <S.SaveButton type="submit">Save</S.SaveButton>
          </S.ButtonGroup>
        </S.ModalInner>
      </S.ModalContent>
    </S.ModalOverlay>
  );
};

export default BankDetailsModal;
