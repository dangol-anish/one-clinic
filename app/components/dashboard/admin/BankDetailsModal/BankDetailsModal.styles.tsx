import styled from "@emotion/styled";
import Image from "next/image";

export const ModalOverlay = styled.div`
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

export const ModalContent = styled.div`
  background: #fff8f2;
  padding: 20px;
  border-radius: 20px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
`;

export const ModalInner = styled.div`
  background: #fff8f2;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ModalTitle = styled.h2`
  margin: 0;
  font-size: 16px;
  color: var(--text-primary);
  font-weight: 600;
  margin-bottom: 1em;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--text-secondary);
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  background: white;
  padding: 1em;
  border-radius: 16px;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  margin-bottom: 5px;
  font-size: 14px;
  font-weight: 400;
  color: var(--text-primary);
`;

export const LabelBig = styled.label`
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 5px;
`;

export const Input = styled.input`
  padding: 10px;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  margin-bottom: 4px;
  font-size: 14px;
  &:focus {
    border-color: var(--color-primary);
    outline: none;
  }

  /* Chrome, Safari, Edge, Opera */
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* Firefox */
  &[type="number"] {
    -moz-appearance: textfield;
  }
`;

export const ErrorMessage = styled.p`
  color: red;
  font-size: 12px;
  margin-top: 5px;
`;

export const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;

export const CancelButton = styled.button`
  background: white;
  color: var(--color-primary);

  padding: 10px 20px;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s ease;
  &:hover {
    background: var(--color-primary);
    color: white;
  }
`;

export const SaveButton = styled.button`
  background: var(--color-primary);
  color: white;
  padding: 10px 30px;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  font-size: 14px;
  border: 1px solid var(--color-primary);

  &:hover {
    background: white;
    border: 1px solid var(--color-primary);
    color: var(--color-primary);
  }
`;

export const UploadBox = styled.label`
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
  width: 100%;
  height: 150px;
  cursor: pointer;
`;

export const UploadLabel = styled.div`
  font-size: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5em;
`;

export const AddContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ProfileImagePreviewWrapper = styled.div`
  position: relative;
  width: 230px;
  height: 150px;
  border-radius: 7.796px;
  overflow: hidden;
  margin-top: 0.5em;
  border: 1px solid var(--stroke);
`;

export const PreviewImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const RemoveImageButton = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  z-index: 10;

  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }
`;

export const SuccessText = styled.p`
  color: green;
  font-size: 14px;
  margin-top: 4px;
  text-align: center;
`;
