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
import { CLASSES, TEACHERS } from "@/lib/data"

export default function AdminClassesPage() {
  const getTeacherName = (teacherId: string) => {
    return TEACHERS.find(t => t.id === teacherId)?.name || 'N/A';
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Semua Kelas</CardTitle>
        <CardDescription>
          Berikut adalah daftar semua kelas yang terdaftar di sistem.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Kelas</TableHead>
              <TableHead>Guru</TableHead>
              <TableHead>Tahun Ajaran</TableHead>
              <TableHead>Semester</TableHead>
              <TableHead className="text-right">Jumlah Siswa</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CLASSES.map((classItem) => (
              <TableRow key={classItem.id}>
                <TableCell className="font-medium">{classItem.name}</TableCell>
                <TableCell>{getTeacherName(classItem.teacherId)}</TableCell>
                <TableCell>{classItem.academicYear}</TableCell>
                <TableCell>
                  <Badge variant={classItem.semester === 'Ganjil' ? 'default' : 'secondary'}>
                    {classItem.semester}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{classItem.studentIds.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
