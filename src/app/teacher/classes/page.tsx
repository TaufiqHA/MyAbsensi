import Link from "next/link"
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
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, PlusCircle } from "lucide-react"
import { CLASSES } from "@/lib/data"

export default function TeacherClassesPage() {
  // Assuming logged in teacher is teacher-1
  const teacherClasses = CLASSES.filter(c => c.teacherId === 'teacher-1');

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Kelas Saya</CardTitle>
          <CardDescription>
            Berikut adalah daftar semua kelas yang Anda ajar.
          </CardDescription>
        </div>
        <Button asChild>
          <Link href="/teacher/classes/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Buat Kelas Baru
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Kelas</TableHead>
              <TableHead>Tahun Ajaran</TableHead>
              <TableHead>Semester</TableHead>
              <TableHead className="text-right">Jumlah Siswa</TableHead>
              <TableHead className="w-[120px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teacherClasses.map((classItem) => (
              <TableRow key={classItem.id}>
                <TableCell className="font-medium">{classItem.name}</TableCell>
                <TableCell>{classItem.academicYear}</TableCell>
                <TableCell>
                  <Badge variant={classItem.semester === 'Ganjil' ? 'default' : 'secondary'}>
                    {classItem.semester}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{classItem.studentIds.length}</TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/teacher/classes/${classItem.id}`}>
                      Kelola <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
             {teacherClasses.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">
                        Anda belum memiliki kelas.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
