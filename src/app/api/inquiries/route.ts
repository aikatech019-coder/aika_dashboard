import { NextRequest, NextResponse } from 'next/server';
import * as XLSX from 'xlsx';

const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbygPY_5UjPzHfjCm94CgEh34M-9zoxrKIr96fbhj_JGFJrIOGfsxJvv6P6AYGNU_hiO/exec';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  submittedAt: string;
}

// ── POST: Send to Google Sheets ──
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, interest, message } = body;

    // Validation
    if (!name || !email || !interest || !message) {
      return NextResponse.json(
        { error: 'Name, email, interest, and message are required.' },
        { status: 400 }
      );
    }

    const inquiry: Inquiry = {
      id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name,
      email,
      phone: phone || '',
      interest,
      message,
      submittedAt: new Date().toISOString(),
    };

    // 🔥 SEND TO GOOGLE SHEETS
    const res = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry),
    });

    if (!res.ok) {
      throw new Error('Failed to send to Google Sheets');
    }

    return NextResponse.json(
      { success: true, id: inquiry.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Failed to process inquiry.' },
      { status: 500 }
    );
  }
}

// ── GET: Fetch from Google Sheets → Download Excel ──
export async function GET() {
  try {
    const res = await fetch(SCRIPT_URL);

    if (!res.ok) {
      throw new Error('Failed to fetch data');
    }

    const inquiries = await res.json();

    const worksheet = XLSX.utils.json_to_sheet(inquiries);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Inquiries');

    const buffer = XLSX.write(workbook, {
      type: 'buffer',
      bookType: 'xlsx',
    });

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="aika-inquiries.xlsx"`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to generate Excel file.' },
      { status: 500 }
    );
  }
}