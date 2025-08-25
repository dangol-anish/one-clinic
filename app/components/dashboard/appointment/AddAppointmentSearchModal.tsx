import React from "react";
import AddAppointmentModal from "./AddAppointmentModal";

interface AddAppointmentSearchModalProps {
  onClose: () => void;
}

const AddAppointmentSearchModal: React.FC<AddAppointmentSearchModalProps> = ({
  onClose,
}) => {
  const [isAddAppointmentOpen, setIsAddAppointmentOpen] = React.useState(false);

  const handleOpenAddAppointment = () => {
    onClose(); // close this modal
    setIsAddAppointmentOpen(true); // open the other modal
  };

  return (
    <>
      <div>
        <div>AddAppointmentSearchModal</div>
        <button
          style={{
            marginTop: "12px",
            padding: "8px 16px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "var(--color-primary)",
            color: "white",
            cursor: "pointer",
          }}
          onClick={handleOpenAddAppointment} // OPEN AddAppointmentModal
        >
          Open Add Appointment
        </button>

        <button
          style={{
            marginTop: "12px",
            padding: "8px 16px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#666",
            color: "white",
            cursor: "pointer",
          }}
          onClick={onClose} // just close this modal
        >
          Close
        </button>
      </div>

      {isAddAppointmentOpen && (
        <AddAppointmentModal
          isOpen={isAddAppointmentOpen}
          onClose={() => setIsAddAppointmentOpen(false)}
        />
      )}
    </>
  );
};

export default AddAppointmentSearchModal;
