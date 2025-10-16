"use client";
import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import { IoClose } from "react-icons/io5";
import Image from "next/image";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { getClinicQrCode } from "@/app/services/clinicService";
import { toast } from "react-toastify";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  position: relative;
  width: 400px;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
  background: var(
    --Yellow-Linear,
    linear-gradient(245deg, #fff 0%, #fff8f1 97.81%)
  );
`;

const CloseButton = styled(IoClose)`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-secondary);
`;

const HeaderTextContainer = styled.div`
  width: 100%;
`;

const HeaderText = styled.div`
  display: flex;
  gap: 0.2em;
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 36px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
  text-align: left;
`;

const DescriptionText = styled.div`
  color: var(--Sec-text, #8b8b8b);
  text-align: center;
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 22.4px */
`;

const Highlight = styled.div`
  color: var(--Highlight, #f59080);
  font-family: Urbanist;
  font-size: 36px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 50.4px */
`;

interface QRModalProps {
  onClose: () => void;
}

const QRModal: React.FC<QRModalProps> = ({ onClose }) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicId = clinic?.data?.id;

  useEffect(() => {
    const fetchQrCode = async () => {
      if (clinicId) {
        try {
          const url = await getClinicQrCode(String(clinicId));
          setQrCodeUrl(url);
        } catch (error) {
          console.error("Error fetching QR code:", error);
          toast.error("Could not load the clinic's QR code.");
        }
      }
    };

    fetchQrCode();
  }, [clinicId]);

  return (
    <Overlay>
      <ModalContainer>
        <CloseButton onClick={onClose} />
        <HeaderTextContainer>
          <HeaderText>
            <Highlight>One</Highlight> Clinic.
          </HeaderText>
        </HeaderTextContainer>
        <DescriptionText>
          Show this QR code to the patient to fill in their information on their
          own device.
        </DescriptionText>
        <div
          style={{
            marginTop: "16px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "220px",
            height: "220px",
            position: "relative",
          }}
        >
          {qrCodeUrl ? (
            <Image
              src={qrCodeUrl}
              alt="QR Code"
              layout="fill"
              objectFit="contain"
            />
          ) : (
            <p>Loading QR Code...</p>
          )}
        </div>
      </ModalContainer>
    </Overlay>
  );
};

export default QRModal;
