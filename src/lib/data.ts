export type Application = {
  id: string;
  name: string;
  email: string;
  program: string;
  submissionDate: string;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected';
  avatar: string;
  cnic: string;
};

export const applications: Application[] = [
  {
    id: 'APP001',
    name: 'Zainab Ahmed',
    email: 'zainab.ahmed@example.com',
    program: 'Computer Science',
    submissionDate: '2023-10-01',
    status: 'Approved',
    avatar: 'https://picsum.photos/seed/101/40/40',
    cnic: '34101-1234567-1'
  },
  {
    id: 'APP002',
    name: 'Bilal Khan',
    email: 'bilal.khan@example.com',
    program: 'Business Administration',
    submissionDate: '2023-10-02',
    status: 'Under Review',
    avatar: 'https://picsum.photos/seed/102/40/40',
    cnic: '34101-1234567-2'
  },
  {
    id: 'APP003',
    name: 'Aisha Malik',
    email: 'aisha.malik@example.com',
    program: 'Electrical Engineering',
    submissionDate: '2023-10-03',
    status: 'Rejected',
    avatar: 'https://picsum.photos/seed/103/40/40',
    cnic: '34101-1234567-3'
  },
  {
    id: 'APP004',
    name: 'Omar Abdullah',
    email: 'omar.abdullah@example.com',
    program: 'Data Science',
    submissionDate: '2023-10-04',
    status: 'Pending',
    avatar: 'https://picsum.photos/seed/104/40/40',
    cnic: '34101-1234567-4'
  },
    {
    id: 'APP005',
    name: 'Fatima Ali',
    email: 'fatima.ali@example.com',
    program: 'Graphic Design',
    submissionDate: '2023-10-05',
    status: 'Approved',
    avatar: 'https://picsum.photos/seed/105/40/40',
    cnic: '34101-1234567-5'
  },
];

export type Staff = {
    id: string;
    name: string;
    email: string;
    role: 'Admin' | 'Reviewer';
    lastLogin: string;
    avatar: string;
}

export const staff: Staff[] = [
    {
        id: 'STF01',
        name: 'Dr. Arshad',
        email: 'dr.arshad@example.com',
        role: 'Admin',
        lastLogin: '2023-10-25',
        avatar: 'https://picsum.photos/seed/201/40/40'
    },
    {
        id: 'STF02',
        name: 'Ms. Sana',
        email: 'ms.sana@example.com',
        role: 'Reviewer',
        lastLogin: '2023-10-24',
        avatar: 'https://picsum.photos/seed/202/40/40'
    },
     {
        id: 'STF03',
        name: 'Mr. Iqbal',
        email: 'mr.iqbal@example.com',
        role: 'Reviewer',
        lastLogin: '2023-10-23',
        avatar: 'https://picsum.photos/seed/203/40/40'
    }
]

export const dashboardStats = {
    totalApplications: 1250,
    pending: 320,
    underReview: 150,
    approved: 480,
    rejected: 300,
};

export const applicationsByMonth = [
    { month: 'Jan', applications: 120 },
    { month: 'Feb', applications: 180 },
    { month: 'Mar', applications: 250 },
    { month: 'Apr', applications: 210 },
    { month: 'May', applications: 320 },
    { month: 'Jun', applications: 170 },
];

export const applicationStatusDistribution = [
    { name: 'Approved', value: 480, fill: 'var(--color-approved)' },
    { name: 'Pending', value: 320, fill: 'var(--color-pending)' },
    { name: 'Under Review', value: 150, fill: 'var(--color-review)' },
    { name: 'Rejected', value: 300, fill: 'var(--color-rejected)' },
]
