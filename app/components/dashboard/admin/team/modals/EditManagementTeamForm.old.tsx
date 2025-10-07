import React, { useEffect, useState } from "react";
import { ManagementTeamMemberDto } from "@/app/store/slices/managementTeamSlice";
import {
  ModalContent,
  ModalActions,
  CancelButton,
  DeleteButton as SaveButton,
} from "../TeamList.styles"; // Assuming these styles are shared

interface EditManagementTeamFormProps {
  initialData: ManagementTeamMemberDto;
  onSubmit: (payload: Partial<ManagementTeamMemberDto>) => void;
  onCancel: () => void;
}

const EditManagementTeamForm: React.FC<EditManagementTeamFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<Partial<ManagementTeamMemberDto>>({
    fullName: "",
    role: "",
    gender: undefined,
    age: undefined,
    phoneNumber: "",
    email: "",
    department: "",
    address: "",
    status: undefined,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        fullName: initialData.fullName || "",
        role: initialData.role || "",
        gender: initialData.gender || undefined,
        age: initialData.age || undefined,
        phoneNumber: initialData.phoneNumber || "",
        email: initialData.email || "",
        department: initialData.department || "",
        address: initialData.address || "",
        status: initialData.status || undefined,
      });
    }
  }, [initialData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <ModalContent>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="fullName">Full Name:</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="role">Role:</label>
          <input
            id="role"
            name="role"
            type="text"
            value={formData.role}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="gender">Gender:</label>
          <select
            id="gender"
            name="gender"
            value={formData.gender || ""}
            onChange={handleInputChange}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="age">Age:</label>
          <input
            id="age"
            name="age"
            type="number"
            value={formData.age || ""}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="phoneNumber">Phone Number:</label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="text"
            value={formData.phoneNumber}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="department">Department:</label>
          <input
            id="department"
            name="department"
            type="text"
            value={formData.department}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="address">Address:</label>
          <input
            id="address"
            name="address"
            type="text"
            value={formData.address}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            name="status"
            value={formData.status || ""}
            onChange={handleInputChange}
          >
            <option value="">Select Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <ModalActions>
          <CancelButton type="button" onClick={onCancel}>Cancel</CancelButton>
          <SaveButton type="submit">Save Changes</SaveButton>
        </ModalActions>
      </form>
    </ModalContent>
  );
};

export default EditManagementTeamForm;
