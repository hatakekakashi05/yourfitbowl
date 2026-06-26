import { NextResponse } from 'next/server';
import { MENU_ITEMS } from '@/lib/constants';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await connectToDatabase();
    
    // If DB is connected, we would fetch from it here
    // For now, return the fallback data
    return NextResponse.json(MENU_ITEMS);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch menu items' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    // In a real app, we would validate auth and insert into DB here
    console.log('Received new menu item:', body);
    
    return NextResponse.json({ success: true, item: { ...body, id: Date.now().toString() } });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add item' }, { status: 500 });
  }
}
