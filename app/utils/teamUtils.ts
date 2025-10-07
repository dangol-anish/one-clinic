import TableImage from "@/public/dashboard/admin/team/TableImage.svg";
import { ManagementTeamMemberDto } from "@/app/store/slices/managementTeamSlice";
import { TeamMemberDisplayData } from "@/app/types/team";

// Updated interface to handle image as array
export interface MedicalStaff {
  id: string;
  fullName: string;
  image?: string | string[]; // Can be string or array of strings
  category: string;
  department: string;
  status: string;
}

// Helper function to get avatar source, now more robust for different image types
export const getAvatarSrc = (image?: string | string[]) => {
  console.log("getAvatarSrc: Input image:", image);
  if (!image) {
    console.log("getAvatarSrc: No image provided, returning TableImage.");
    return TableImage;
  }

  let firstImage: string;

  if (Array.isArray(image)) {
    if (image.length === 0) {
      console.log("getAvatarSrc: Image array is empty, returning TableImage.");
      return TableImage;
    }
    firstImage = image[0];
  } else {
    firstImage = image;
  }
  console.log("getAvatarSrc: firstImage:", firstImage);
  console.log("getAvatarSrc: process.env.NEXT_PUBLIC_BASE_URL:", process.env.NEXT_PUBLIC_BASE_URL);

  // If it's already a data URL or a full URL, use it directly
  if (firstImage.startsWith("data:") || firstImage.startsWith("http")) {
    console.log("getAvatarSrc: firstImage is already a data URL or http URL, returning directly.");
    return firstImage;
  }

  // If it's a relative path that already includes '/api/uploads/',
  // then we should only prepend the origin (e.g., http://localhost:3000)
  // to avoid duplicating '/api'.
  if (firstImage.startsWith("/api/uploads/") && process.env.NEXT_PUBLIC_BASE_URL) {
    const baseUrl = new URL(process.env.NEXT_PUBLIC_BASE_URL);
    const constructedUrl = `${baseUrl.origin}${firstImage}`;
    console.log("getAvatarSrc: firstImage starts with /api/uploads/, returning constructed URL:", constructedUrl);
    return constructedUrl;
  }

  // If it's a relative path (e.g., from management team), prepend base URL
  if (firstImage.startsWith("/") && process.env.NEXT_PUBLIC_BASE_URL) {
    const constructedUrl = `${process.env.NEXT_PUBLIC_BASE_URL}${firstImage}`;
    console.log("getAvatarSrc: firstImage starts with /, returning constructed URL:", constructedUrl);
    return constructedUrl;
  }

  // If it's a base64 string without data URL prefix, add it
  const base64Url = `data:image/jpeg;base64,${firstImage}`;
  console.log("getAvatarSrc: firstImage is a raw base64 string, returning data URL:", base64Url);
  return base64Url;
};

export const transformMedicalStaffToDisplayData = (staff: MedicalStaff): TeamMemberDisplayData => {
  return {
    id: staff.id,
    fullName: staff.fullName,
    displayImage: getAvatarSrc(staff.image), // Use the helper for image
    displayCategory: staff.category,
    displayDepartment: staff.department,
    status: staff.status,
    type: 'medicalStaff',
  };
};

export const transformManagementTeamToDisplayData = (member: ManagementTeamMemberDto): TeamMemberDisplayData => {
  const department = Array.isArray(member.department) && member.department.length > 0
    ? member.department[0]
    : '';

  return {
    id: member.id.toString(), // Ensure ID is string
    fullName: member.fullName,
    displayImage: getAvatarSrc(member.images), // Use the helper for image
    displayCategory: member.role, // Map role to displayCategory
    displayDepartment: department,
    status: member.status,
    type: 'managementTeam',
  };
};
