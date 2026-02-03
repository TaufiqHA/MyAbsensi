'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import { CLASSES, ATTENDANCE_RECORDS, MASTER_STUDENTS } from "@/lib/data"
import Link from "next/link"
import { notFound, useParams } from 'next/navigation'

export default function ClassDetailPage() {
  const params = useParams();
  const classId = params.classId as string;
  const classInfo = CLASSES.find(c => c.id === classId);

  if (!classInfo) {
    notFound();
  }

  const attendanceSessions = ATTENDANCE_RECORDS.filter(ar => ar.classId === classId);
  const students = MASTER_STUDENTS.filter(s => classInfo.studentIds.includes(s.id));

  const getAttendanceStatusCount = (records: typeof attendanceSessions[0]['records'], status: 'present' | 'sick' | 'excused' | 'absent') => {
    return records.filter(r => r.status === status).length;
  }

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">{classInfo.name}</h1>
          <p className="text-muted-foreground">
            {classInfo.academicYear} - Semester {classInfo.semester}
          </p>
        </div>
        <Button asChild>
          <Link href={`/teacher/classes/${classId}/attendance/new`}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Ambil Absensi
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="attendance">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="attendance">Sesi Absensi</TabsTrigger>
          <TabsTrigger value="students">Daftar Siswa</TabsTrigger>
        </TabsList>
        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle>Riwayat Absensi</CardTitle>
              <CardDescription>
                Berikut adalah daftar sesi absensi yang telah dilakukan untuk kelas ini.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tanggal</TableHead>
                    <TableHead className="text-center">Hadir</TableHead>
                    <TableHead className="text-center">Sakit</TableHead>
                    <TableHead className="text-center">Izin</TableHead>
                    <TableHead className="text-center">Alpa</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendanceSessions.map(session => (
                    <TableRow key={session.id}>
                      <TableCell className="font-medium">{new Date(session.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</TableCell>
                      <TableCell className="text-center">{getAttendanceStatusCount(session.records, 'present')}</TableCell>
                      <TableCell className="text-center">{getAttendanceStatusCount(session.records, 'sick')}</TableCell>
                      <TableCell className="text-center">{getAttendanceStatusCount(session.records, 'excused')}</TableCell>
                      <TableCell className="text-center">{getAttendanceStatusCount(session.records, 'absent')}</TableCell>
                      <TableCell className="text-right">
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/teacher/classes/${classId}/attendance/${session.id}`}>
                            Lihat Detail
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                   {attendanceSessions.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={6} className="text-center h-24">
                            Belum ada sesi absensi.
                        </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="students">
          <Card>
            <CardHeader>
              <CardTitle>Daftar Siswa</CardTitle>
              <CardDescription>
                Berikut adalah daftar siswa yang terdaftar di kelas {classInfo.name}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>NISN</TableHead>
                    <TableHead>Nama Siswa</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map(student => (
                    <TableRow key={student.id}>
                      <TableCell>{student.studentIdNumber}</TableCell>
                      <TableCell>{student.name}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
