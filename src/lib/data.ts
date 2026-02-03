import type { Teacher, Student, Class, AttendanceRecord } from './types';

export const TEACHERS: Teacher[] = [
  { id: 'teacher-1', name: 'Budi Hartono', avatarUrl: 'https://picsum.photos/seed/teacher1/200/200' },
  { id: 'teacher-2', name: 'Citra Lestari', avatarUrl: 'https://picsum.photos/seed/teacher2/200/200' },
];

export const MASTER_STUDENTS: Student[] = Array.from({ length: 25 }, (_, i) => ({
  id: `student-${i + 1}`,
  name: `Siswa ${String.fromCharCode(65 + i)}`,
  studentIdNumber: `NISN${2024000 + i + 1}`,
}));

export const ACADEMIC_YEARS: string[] = ['2023/2024', '2024/2025', '2025/2026'];
export const SEMESTERS = ['Ganjil', 'Genap'] as const;

export const CLASSES: Class[] = [
  {
    id: 'class-1',
    name: 'Matematika 10-A',
    academicYear: '2024/2025',
    semester: 'Ganjil',
    teacherId: 'teacher-1',
    studentIds: MASTER_STUDENTS.slice(0, 15).map(s => s.id),
  },
  {
    id: 'class-2',
    name: 'Fisika 11-B',
    academicYear: '2024/2025',
    semester: 'Ganjil',
    teacherId: 'teacher-1',
    studentIds: MASTER_STUDENTS.slice(10, 25).map(s => s.id),
  },
  {
    id: 'class-3',
    name: 'Bahasa Indonesia 12-C',
    academicYear: '2024/2025',
    semester: 'Genap',
    teacherId: 'teacher-2',
    studentIds: MASTER_STUDENTS.slice(5, 20).map(s => s.id),
  },
  {
    id: 'class-4',
    name: 'Kimia 10-D',
    academicYear: '2023/2024',
    semester: 'Genap',
    teacherId: 'teacher-2',
    studentIds: MASTER_STUDENTS.slice(0, 10).map(s => s.id),
  }
];

export const ATTENDANCE_RECORDS: AttendanceRecord[] = [
  {
    id: 'att-1',
    classId: 'class-1',
    date: '2024-07-22',
    records: CLASSES.find(c => c.id === 'class-1')!.studentIds.map((studentId, i) => ({
      studentId,
      status: i === 1 ? 'sick' : i === 3 ? 'excused' : i === 5 ? 'absent' : 'present',
    })),
  },
  {
    id: 'att-2',
    classId: 'class-1',
    date: '2024-07-23',
    records: CLASSES.find(c => c.id === 'class-1')!.studentIds.map((studentId, i) => ({
      studentId,
      status: (i > 0 && i % 4 === 0) ? 'absent' : 'present',
    })),
  },
];
