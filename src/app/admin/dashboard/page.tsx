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
import { Download } from "lucide-react"
import { CLASSES, TEACHERS, MASTER_STUDENTS } from "@/lib/data"

export default function AdminDashboard() {
  const getTeacherName = (teacherId: string) => {
    return TEACHERS.find(t => t.id === teacherId)?.name || 'N/A';
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold md:text-3xl">Monitoring Semua Kelas</h1>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Laporan
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Kelas Aktif</CardTitle>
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
                <TableHead className="hidden md:table-cell">Tahun Ajaran</TableHead>
                <TableHead className="hidden sm:table-cell">Semester</TableHead>
                <TableHead className="text-right">Jumlah Siswa</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {CLASSES.map((classItem) => (
                <TableRow key={classItem.id}>
                  <TableCell className="font-medium">{classItem.name}</TableCell>
                  <TableCell>{getTeacherName(classItem.teacherId)}</TableCell>
                  <TableCell className="hidden md:table-cell">{classItem.academicYear}</TableCell>
                  <TableCell className="hidden sm:table-cell">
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
    </div>
  )
}
