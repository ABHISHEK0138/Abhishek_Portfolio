import { NextResponse } from 'next/server';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

export async function GET() {
  try {
    // Place your resume PDF at public/resume.pdf
    const resumePath = join(process.cwd(), 'public', 'resume.pdf');

    if (!existsSync(resumePath)) {
      return NextResponse.json(
        { error: 'Resume not found. Please add resume.pdf to the /public folder.' },
        { status: 404 }
      );
    }

    const file = readFileSync(resumePath);
    return new NextResponse(file, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Abhishek_Naik_Resume.pdf"',
      },
    });
  } catch (error) {
    console.error('Resume download error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
