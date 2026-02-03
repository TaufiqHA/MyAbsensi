import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusCircle, Users, Calendar, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { CLASSES } from "@/lib/data"

export default function TeacherDashboard() {
  // Assuming logged in teacher is teacher-1
  const teacherClasses = CLASSES.filter(c => c.teacherId === 'teacher-1');

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Dashboard Guru</h1>
          <p className="text-muted-foreground">Selamat datang kembali, Budi Hartono!</p>
        </div>
        <Button asChild className="w-full md:w-auto">
          <Link href="/teacher/classes/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Buat Kelas Baru
          </Link>
        </Button>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teacherClasses.map((classItem) => (
          <Card key={classItem.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {classItem.name}
                <Badge variant={classItem.semester === 'Ganjil' ? 'default' : 'secondary'}>
                  {classItem.semester}
                </Badge>
              </CardTitle>
              <CardDescription>Tahun Ajaran: {classItem.academicYear}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{classItem.studentIds.length} Siswa terdaftar</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>2 Sesi Absensi</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href={`/teacher/classes/${classItem.id}`}>
                  Kelola Kelas <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
        {teacherClasses.length === 0 && (
          <Card className="md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center p-10">
            <CardHeader>
              <CardTitle>Belum Ada Kelas</CardTitle>
              <CardDescription>Anda belum membuat kelas. Silakan buat kelas baru untuk memulai.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/teacher/classes/new">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Buat Kelas Baru
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
