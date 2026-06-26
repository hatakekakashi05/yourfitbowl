import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    
    // In a real app, we would send an email (e.g. using Resend, SendGrid) or save to DB here
    console.log('New contact submission:', body);
    
    return NextResponse.json({ success: true, message: 'Message received successfully' });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json({ error: 'Failed to submit message' }, { status: 500 });
  }
}
