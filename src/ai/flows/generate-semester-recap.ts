'use server';

/**
 * @fileOverview Generates a semester recap of student attendance, calculates presences, and identifies attendance exceptions.
 *
 * - generateSemesterRecap - A function to generate the semester recap and identify students with attendance issues.
 * - GenerateSemesterRecapInput - The input type for the generateSemesterRecap function.
 * - GenerateSemesterRecapOutput - The return type for the generateSemesterRecap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSemesterRecapInputSchema = z.object({
  classId: z.string().describe('The ID of the class for which to generate the recap.'),
  className: z.string().describe('The name of the class.'),
  studentRecords: z.array(
    z.object({
      studentId: z.string().describe('The ID of the student.'),
      studentName: z.string().describe('The name of the student.'),
      attendanceCount: z.number().describe('The number of days the student was present.'),
      totalClassDays: z.number().describe('The total number of class days in the semester.'),
    })
  ).describe('Array of student attendance records.'),
  passingThreshold: z.number().describe('The minimum attendance percentage required to pass the class.'),
});

export type GenerateSemesterRecapInput = z.infer<typeof GenerateSemesterRecapInputSchema>;

const GenerateSemesterRecapOutputSchema = z.object({
  recapSummary: z.string().describe('A summary of the semester recap, including overall attendance statistics.'),
  attendanceExceptions: z.array(
    z.object({
      studentId: z.string().describe('The ID of the student with an attendance exception.'),
      studentName: z.string().describe('The name of the student with an attendance exception.'),
      attendancePercentage: z.number().describe('The attendance percentage of the student.'),
      reason: z.string().describe('The reason for the attendance exception.'),
    })
  ).describe('Array of students with attendance exceptions (below the passing threshold).'),
});

export type GenerateSemesterRecapOutput = z.infer<typeof GenerateSemesterRecapOutputSchema>;

export async function generateSemesterRecap(input: GenerateSemesterRecapInput): Promise<GenerateSemesterRecapOutput> {
  return generateSemesterRecapFlow(input);
}

const generateSemesterRecapPrompt = ai.definePrompt({
  name: 'generateSemesterRecapPrompt',
  input: {schema: GenerateSemesterRecapInputSchema},
  output: {schema: GenerateSemesterRecapOutputSchema},
  prompt: `You are an AI assistant that generates semester recaps for teachers, identifying students with attendance exceptions.

  Analyze the provided student attendance records for class "{{className}}" (ID: {{classId}}). The passing attendance threshold is {{passingThreshold}}%.

  Student Records:
  {{#each studentRecords}}
  - Student ID: {{studentId}}, Name: {{studentName}}, Attendance: {{attendanceCount}} / {{totalClassDays}} ({{percentage attendanceCount totalClassDays}})
  {{/each}}

  Generate a recap summary highlighting key statistics, such as average attendance.
  Identify students who fall below the {{passingThreshold}}% attendance threshold and provide a reason for each exception.

  Output the recap summary and a list of attendance exceptions. Make sure the attendance exceptions include studentId, studentName, attendancePercentage, and reason. Make sure the attendancePercentage is accurate.
  Ensure that the response is well formatted and readable.

  Here's how to calculate percentage: Create a Handlebars helper called 'percentage'.
  `,
  helpers: {
    percentage: (attendanceCount: number, totalClassDays: number) => {
      const percentage = (attendanceCount / totalClassDays) * 100;
      return percentage.toFixed(2) + '%';
    },
  },
});

const generateSemesterRecapFlow = ai.defineFlow(
  {
    name: 'generateSemesterRecapFlow',
    inputSchema: GenerateSemesterRecapInputSchema,
    outputSchema: GenerateSemesterRecapOutputSchema,
  },
  async input => {
    const {output} = await generateSemesterRecapPrompt(input);
    return output!;
  }
);
