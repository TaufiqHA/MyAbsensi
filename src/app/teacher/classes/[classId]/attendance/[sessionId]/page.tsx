'use client';

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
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
import { Badge } from '@/components/ui/badge';
import { ChevronLeft } from 'lucide-react';
import { CLASSES, MASTER_STUDENTS, ATTENDANCE_RECORDS } from '@/lib/data';
import type { AttendanceStatus } from '@/lib/types';

const getStatusVariant = (status: AttendanceStatus) => {
  switch (status) {
    case 'present':
      return 'default';
    case 'absent':
      return 'destructive';
    case 'sick':
    case 'excused':
      return 'secondary';
    default:
      return 'outline';
  }
};

const getStatusLabel = (status: AttendanceStatus) => {
    switch (status) {
        case 'present': return 'Hadir';
        case 'sick': return 'Sakit';
        case 'excused': return 'Izin';
        case 'absent': return 'Alpa';
        default: return 'Tidak diketahui';
    }
}


export default function AttendanceDetailPage() {
  const params = useParams();
  const classId = params.classId as string;
  const sessionId = params.sessionId as string;

  const classInfo = CLASSES.find(c => c.id === classId);
  const attendanceSession = ATTENDANCE_RECORDS.find(
    ar => ar.id === sessionId && ar.classId === classId
  );

  if (!classInfo || !attendanceSession) {
    notFound();
  }

  const students = MASTER_STUDENTS.filter(s => classInfo.studentIds.includes(s.id));

  const getStudentName = (studentId: string) => {
    return students.find(s => s.id === studentId)?.name || 'Siswa tidak ditemukan';
  };
  
  const sessionDate = new Date(attendanceSession.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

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
                <h1 className="text-2xl font-bold">Detail Absensi</h1>
                <p className="text-muted-foreground">Kelas: {classInfo.name} - {sessionDate}</p>
            </div>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Rincian Kehadiran</CardTitle>
          <CardDescription>
            Berikut adalah rincian kehadiran untuk setiap siswa pada sesi ini.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Siswa</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendanceSession.records.map(record => (
                <TableRow key={record.studentId}>
                  <TableCell className="font-medium">
                    {getStudentName(record.studentId)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={getStatusVariant(record.status)}>
                      {getStatusLabel(record.status)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
