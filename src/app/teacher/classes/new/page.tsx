'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { ACADEMIC_YEARS, SEMESTERS, MASTER_STUDENTS } from '@/lib/data';

const formSchema = z.object({
  name: z.string().min(1, 'Nama kelas harus diisi.'),
  academicYear: z.string({
    required_error: 'Tahun ajaran harus dipilih.',
  }),
  semester: z.string({
    required_error: 'Semester harus dipilih.',
  }),
  studentIds: z.array(z.string()).refine(value => value.length > 0, {
    message: 'Anda harus memilih setidaknya satu siswa.',
  }),
});

export default function NewClassPage() {
    const router = useRouter();
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            studentIds: [],
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        // In a real app, you would save this to your database.
        console.log('New class data:', values);
        toast({
            title: 'Kelas Berhasil Dibuat',
            description: `Kelas "${values.name}" telah berhasil dibuat.`,
        });
        router.push('/teacher/classes');
    }

  return (
    <Card className="max-w-4xl mx-auto">
        <CardHeader>
            <CardTitle>Buat Kelas Baru</CardTitle>
            <CardDescription>
                Isi detail di bawah ini untuk membuat kelas baru.
            </CardDescription>
        </CardHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardContent className="grid gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nama Kelas</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Contoh: Matematika 10-A" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="academicYear"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Tahun Ajaran</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih tahun ajaran" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {ACADEMIC_YEARS.map(year => (
                                                <SelectItem key={year} value={year}>{year}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="semester"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Semester</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                        <SelectValue placeholder="Pilih semester" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {SEMESTERS.map(semester => (
                                            <SelectItem key={semester} value={semester}>{semester}</SelectItem>
                                        ))}
                                    </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </div>
                    </div>
                    <FormField
                        control={form.control}
                        name="studentIds"
                        render={() => (
                            <FormItem>
                                <div className="mb-4">
                                    <FormLabel className="text-base">Pilih Siswa</FormLabel>
                                    <FormDescription>
                                        Pilih siswa yang akan dimasukkan ke dalam kelas ini.
                                    </FormDescription>
                                </div>
                                <ScrollArea className="h-72 w-full rounded-md border">
                                    <div className="p-4">
                                        {MASTER_STUDENTS.map((student) => (
                                        <FormField
                                            key={student.id}
                                            control={form.control}
                                            name="studentIds"
                                            render={({ field }) => {
                                            return (
                                                <FormItem
                                                    key={student.id}
                                                    className="flex flex-row items-start space-x-3 space-y-0 py-2"
                                                >
                                                    <FormControl>
                                                        <Checkbox
                                                            checked={field.value?.includes(student.id)}
                                                            onCheckedChange={(checked) => {
                                                            return checked
                                                                ? field.onChange([...(field.value || []), student.id])
                                                                : field.onChange(
                                                                    field.value?.filter(
                                                                        (value) => value !== student.id
                                                                    )
                                                                    )
                                                            }}
                                                        />
                                                    </FormControl>
                                                    <FormLabel className="font-normal flex justify-between w-full">
                                                        <span>{student.name}</span>
                                                        <span className="text-muted-foreground text-sm">{student.studentIdNumber}</span>
                                                    </FormLabel>
                                                </FormItem>
                                            )
                                            }}
                                        />
                                        ))}
                                    </div>
                                </ScrollArea>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
                <CardFooter className="justify-end gap-2">
                    <Button type="button" variant="outline" asChild>
                        <Link href="/teacher/classes">Batal</Link>
                    </Button>
                    <Button type="submit">Simpan Kelas</Button>
                </CardFooter>
            </form>
        </Form>
    </Card>
  );
}
