export interface TeamMemberDisplayData {
  id: string;
  fullName: string;
  status: string;
  displayCategory: string; // For medical staff: category, for management team: role
  displayImage: string;
  displayDepartment: string;
  type: 'medicalStaff' | 'managementTeam';
}
