import { AiOutlineDelete } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/app/store/store"; // adjust based on your setup
import { removeServiceItem } from "@/app/store/slices/serviceSlice";
import { useState } from "react";

type ServiceType = "product" | "procedure" | "labTest";

interface ServiceToDelete {
  type: ServiceType;
  clinicId: string;
  id: string;
  name: string;
}

interface DeleteServiceModalProps {
  show: boolean;
  onClose: () => void;
  serviceToDelete: ServiceToDelete | null;
}

const DeleteServiceModal: React.FC<DeleteServiceModalProps> = ({
  show,
  onClose,
  serviceToDelete,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isDeleting, setIsDeleting] = useState(false);

  if (!show || !serviceToDelete) return null;

  const handleDeleteConfirm = async () => {
    if (!serviceToDelete) return;
    const payload = {
      type: serviceToDelete.type,
      clinicId: serviceToDelete.clinicId,
      id: serviceToDelete.id,
    };
    console.log("Payload passed to backend for deletion:", payload);
    setIsDeleting(true);
    try {
      await dispatch(removeServiceItem(payload)).unwrap();
      onClose(); // close modal on success
    } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        {/* Header */}
        <div className="mb-4">
          <h2 className="text-xl font-semibold">Confirm Deletion</h2>
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center">
          <AiOutlineDelete size={48} color="#ef4444" className="mb-2" />
          <p className="text-gray-700 mb-2">
            Are you sure you want to delete <b>{serviceToDelete.name}</b>?
          </p>
          <p className="text-sm text-gray-500">
            This action cannot be undone. All associated data will be
            permanently removed.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleDeleteConfirm}
            disabled={isDeleting}
            className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteServiceModal;
