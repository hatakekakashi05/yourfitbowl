import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const subscribers = await prisma.subscriber.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(subscribers);
  } catch (error) {
    console.error('Subscription API GET Error:', error);
    return NextResponse.json({ error: 'Failed to fetch subscribers' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    if (!body.name || !body.phone || !body.address || !body.planTier) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    
    const newSubscriber = await prisma.subscriber.create({
      data: {
        name: body.name,
        phone: body.phone,
        address: body.address,
        planTier: body.planTier,
        timePref: body.timePref || 'Anytime'
      }
    });
    
    return NextResponse.json({ success: true, subscriber: newSubscriber });
  } catch (error) {
    console.error('Subscription API POST Error:', error);
    return NextResponse.json({ error: 'Failed to create subscription' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, status } = body;
    
    if (!id || !status) return NextResponse.json({ error: 'ID and Status required' }, { status: 400 });
    
    const updatedSub = await prisma.subscriber.update({
      where: { id },
      data: { status }
    });
    
    return NextResponse.json({ success: true, subscriber: updatedSub });
  } catch (error) {
    console.error('Subscription API PUT Error:', error);
    return NextResponse.json({ error: 'Failed to update subscription' }, { status: 500 });
  }
}
