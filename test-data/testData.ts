// =============================================
// TEST DATA - Data Driven Testing
// =============================================

export const credentials = {
  valid: { username: 'Admin', password: 'admin123' },
  invalid: { username: 'WrongUser', password: 'WrongPass', desc: 'invalid username & password' },
   invalidpassword: { username: 'Admin', password: 'wrongpass', desc: 'invalid password' },
   empty: { username: '', password: '', desc: 'empty credentials' },
  
};

export const employeeData = [
  {
    firstName: 'John',
    middleName: 'A',
    lastName: 'Doe',
    employeeId: 'EMP001',
    gender: 'Male',
    maritalStatus: 'Single',
  },
  {
    firstName: 'Jane',
    middleName: 'B',
    lastName: 'Smith',
    employeeId: 'EMP002',
    gender: 'Female',
    maritalStatus: 'Married',
  },
];

export const leaveData = [
  { leaveType: 'CAN - FMLA', fromDate: '2025-03-01', toDate: '2025-03-03', comment: 'Medical leave request' },
  { leaveType: 'CAN - FMLA', fromDate: '2025-04-10', toDate: '2025-04-11', comment: 'Personal leave request' },
];

export const adminUserData = [
  {
    userRole: 'Admin',
    employeeName: 'Paul Collings',
    status: 'Enabled',
    username: `testadmin_${Date.now()}`,
    password: 'Admin@1234',
    confirmPassword: 'Admin@1234',
  },
];

export const jobTitleData = [
  { jobTitle: 'QA Engineer', jobDescription: 'Quality Assurance Engineer', note: 'Test automation specialist' },
  { jobTitle: 'DevOps Lead', jobDescription: 'DevOps Lead Engineer', note: 'CI/CD specialist' },
];

export const skillData = [
  { skill: 'Python', yearsOfExperience: '3', competency: 'Basic' },
  { skill: 'Java', yearsOfExperience: '5', competency: 'Expert' },
];

export const workShiftData = [
  { name: `Morning Shift ${Date.now()}`, from: '06:00 AM', to: '02:00 PM', hoursPerDay: '8' },
];

export const searchEmployeeData = [
  { employeeName: 'Paul', employeeId: '', status: 'Active' },
  { employeeName: '', employeeId: '0002', status: '' },
];

export const apiBaseUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2';
