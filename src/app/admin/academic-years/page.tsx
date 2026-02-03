import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import { ACADEMIC_YEARS } from "@/lib/data"

export default function AcademicYearsPage() {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Tahun Ajaran</CardTitle>
            <CardDescription>
                Kelola tahun ajaran untuk sistem absensi.
            </CardDescription>
        </div>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Tambah Tahun Ajaran
        </Button>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md">
            <ul className="divide-y">
                {ACADEMIC_YEARS.map((year) => (
                    <li key={year} className="px-4 py-3 flex justify-between items-center">
                        <span className="font-medium">{year}</span>
                        <Button variant="ghost" size="sm">Hapus</Button>
                    </li>
                ))}
            </ul>
        </div>
      </CardContent>
    </Card>
  )
}
