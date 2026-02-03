export type Student = {
  id: string;
  name: string;
  studentIdNumber: string;
};

export type Teacher = {
  id: string;
  name: a string;
  avatarUrl: string;
};

export type Class = {
  id: string;
  name: string;
  academicYear: string;
  semester: 'Ganjil' | 'Genap';
  teacherId: string;
  studentIds: string[];
};

export type AttendanceStatus = 'present' | 'excused' | 'sick' | 'absent';

export type AttendanceRecord = {
  id: string;
  classId: string;
  date: string; // YYYY-MM-DD
  records: {
    studentId: string;
    status: AttendanceStatus;
  }[];
};
