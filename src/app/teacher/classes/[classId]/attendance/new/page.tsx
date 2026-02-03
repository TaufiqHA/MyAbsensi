'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound, useRouter, useParams } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { ChevronLeft } from 'lucide-react';
import { CLASSES, MASTER_STUDENTS, ATTENDANCE_RECORDS } from '@/lib/data';
import type { AttendanceStatus } from '@/lib/types';

type StudentAttendance = {
  studentId: string;
  status: AttendanceStatus;
};

export default function TakeAttendancePage() {
  const router = useRouter();
  const params = useParams();
  const classId = params.classId as string;
  const { toast } = useToast();
  const classInfo = CLASSES.find(c => c.id === classId);

  if (!classInfo) {
    notFound();
  }

  const students = MASTER_STUDENTS.filter(s => classInfo.studentIds.includes(s.id));

  const [attendance, setAttendance] = useState<StudentAttendance[]>(() =>
    students.map(student => ({ studentId: student.id, status: 'present' }))
  );

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendance(prev =>
      prev.map(att =>
        att.studentId === studentId ? { ...att, status } : att
      )
    );
  };

  const handleSubmit = () => {
    const newRecord = {
      id: `att-${ATTENDANCE_RECORDS.length + 1}`,
      classId,
      date: new Date().toISOString().split('T')[0],
      records: attendance,
    };
    
    // In a real app, you would save this to a database.
    // For now, we just log it to the console and show a toast.
    console.log('Saving attendance record:', newRecord);
    
    toast({
      title: 'Absensi Berhasil Disimpan',
      description: `Absensi untuk tanggal ${new Date(newRecord.date).toLocaleDateString('id-ID')} telah disimpan.`,
    });

    router.push(`/teacher/classes/${classId}`);
  };
  
  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
            <Link href={`/teacher/classes/${classId}`}>
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Link>
        </Button>
        <div>
            <h1 className="text-2xl font-bold">Ambil Absensi</h1>
            <p className="text-muted-foreground">Kelas: {classInfo.name} - {today}</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Daftar Siswa</CardTitle>
          <CardDescription>Pilih status kehadiran untuk setiap siswa.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Siswa</TableHead>
                <TableHead className="text-right">Status Kehadiran</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map(student => {
                const currentStatus = attendance.find(a => a.studentId === student.id)?.status;
                return (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell className="text-right">
                      <RadioGroup
                        value={currentStatus}
                        onValueChange={(value: string) => handleStatusChange(student.id, value as AttendanceStatus)}
                        className="flex justify-end gap-4"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="present" id={`present-${student.id}`} />
                          <Label htmlFor={`present-${student.id}`}>Hadir</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="sick" id={`sick-${student.id}`} />
                          <Label htmlFor={`sick-${student.id}`}>Sakit</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="excused" id={`excused-${student.id}`} />
                          <Label htmlFor={`excused-${student.id}`}>Izin</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="absent" id={`absent-${student.id}`} />
                          <Label htmlFor={`absent-${student.id}`}>Alpa</Label>
                        </div>
                      </RadioGroup>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="justify-end">
          <Button onClick={handleSubmit}>Simpan Absensi</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
