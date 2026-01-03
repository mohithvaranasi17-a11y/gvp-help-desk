
import { Category, CollegeData } from './types';

export const CATEGORIES: Category[] = [
  'Admissions',
  'Examinations',
  'Fee Structure',
  'Academics',
  'Facilities',
  'Scholarships',
  'Placements',
  'Campus Guide',
  'Support',
  'Daily Essentials',
  'Contact'
];

export const INITIAL_COLLEGE_DATA: Record<Category, CollegeData> = {
  'Admissions': {
    category: 'Admissions',
    content: 'Admissions for Gayatri Vidya Parishad (GVP) Degree College are currently processing. Streams: B.Sc (Honours) Computers, Microbiology, B.Com, Statistics, and BCA. Eligibility: 75%+ in 12th/Intermediate. Documents needed: Transfer Certificate, Study Certificate, Marksheets, and Aadhar copy.',
    lastUpdated: new Date().toISOString()
  },
  'Examinations': {
    category: 'Examinations',
    content: 'GVP adheres to a semester system. Internal assessments (Sessional-I and II) count for 25% of the total grade. Final semester exams are in November and April. To check results, log in to the GVP Student Portal with your Roll Number.',
    lastUpdated: new Date().toISOString()
  },
  'Fee Structure': {
    category: 'Fee Structure',
    content: 'Annual Tuition: BCA/Computers (₹1,50,000), B.Sc/Microbiology (₹85,000), B.Com (₹65,000). Payment via GVP Portal or Bank Challan at Union Bank, MVP Colony Branch. Installments: 3 parts per semester.',
    lastUpdated: new Date().toISOString()
  },
  'Academics': {
    category: 'Academics',
    content: `GVP Academic Profile (MVP Colony):
1st Year: 600 | 2nd Year: 700 | 3rd Year: 679.
Timetables for Computers, BCA, Stats, and Microbiology are active. Classes start at 09:00 AM daily. Attendance mandatory at 75%.`,
    lastUpdated: new Date().toISOString()
  },
  'Facilities': {
    category: 'Facilities',
    content: 'Facilities include high-tech Computer Labs (Block A), Central Library (Block C, 3rd Floor), and Specialized Bio-Labs. The Canteen is located behind the Sports Complex.',
    lastUpdated: new Date().toISOString()
  },
  'Scholarships': {
    category: 'Scholarships',
    content: 'State Support: Jagananna Vidya Deevena applicable. GVP Merit Scholarship: Top 5% of each branch get a 25% fee waiver. Special awards for National-level Sports winners.',
    lastUpdated: new Date().toISOString()
  },
  'Placements': {
    category: 'Placements',
    content: 'Top Recruiters: TCS, Wipro, Infosys, Deloitte, and Accenture. Average Package: ₹4.5 LPA. Highest: ₹12 LPA. Placement Cell (Block B, Room 102) offers aptitude training and mock interviews for 3rd-year students.',
    lastUpdated: new Date().toISOString()
  },
  'Campus Guide': {
    category: 'Campus Guide',
    content: 'Location: MVP Colony, Sector 3, Visakhapatnam.\n- Computer Lab: Block A, Ground Floor.\n- Microbiology Lab: Block B, 2nd Floor.\n- Admin Office: Main Building, 1st Floor.\n- Seminar Hall: Block C, Top Floor.\n- Sports Complex: Entry via Sector 3 Gate.',
    lastUpdated: new Date().toISOString()
  },
  'Support': {
    category: 'Support',
    content: 'IT Support: Contact lab assistants in Block A for Wi-Fi SSID "GVP_STUDENT". Grievance Cell: Submit issues anonymously via the red box in the Admin foyer. Counseling: Psychologist available every Tuesday (10 AM - 2 PM, Block B).',
    lastUpdated: new Date().toISOString()
  },
  'Daily Essentials': {
    category: 'Daily Essentials',
    content: 'Canteen Menu Today: Idli/Dosa (Morning), Veg Meals/Fried Rice (Lunch), Samosa/Tea (Evening). Student Portal: gvpce.ac.in (Use student ID as login). Holiday: Next Sunday is a Public Holiday.',
    lastUpdated: new Date().toISOString()
  },
  'Contact': {
    category: 'Contact',
    content: 'Gayatri Vidya Parishad Degree College\nMVP Colony, Sector 3, Visakhapatnam.\nGeneral: 0891-2783706\nWomen Safety: 0891-2783709\nAnti-Ragging: 1800-425-5677\nEmergency: Campus Security Ext. 101',
    lastUpdated: new Date().toISOString()
  }
};
