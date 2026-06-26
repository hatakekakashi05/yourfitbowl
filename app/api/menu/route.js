import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { MENU_ITEMS } from '@/lib/constants'; // Keep for fallback if db empty

export async function GET() {
  try {
    const items = await prisma.menuItem.findMany({
      orderBy: { createdAt: 'desc' }
    });
    
    // Fallback for empty database during initial setup
    if (items.length === 0) {
      return NextResponse.json(MENU_ITEMS);
    }
    
    return NextResponse.json(items);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch menu items' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    const newItem = await prisma.menuItem.create({
      data: {
        name: body.name,
        description: body.description,
        price: Number(body.price),
        protein: Number(body.protein),
        calories: Number(body.calories),
        carbs: Number(body.carbs),
        category: body.category,
        isPopular: Boolean(body.isPopular),
        isAvailable: Boolean(body.isAvailable),
        imageUrl: body.imageUrl || '/images/bowls/placeholder.jpg'
      }
    });
    
    return NextResponse.json({ success: true, item: newItem });
  } catch (error) {
    console.error('Create API Error:', error);
    return NextResponse.json({ error: 'Failed to add item' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
    
    await prisma.menuItem.delete({
      where: { id }
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete API Error:', error);
    return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, ...data } = body;
    
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
    
    // Extract only fields we want to allow updating
    const updateData = {};
    if (data.isAvailable !== undefined) updateData.isAvailable = Boolean(data.isAvailable);
    
    const updatedItem = await prisma.menuItem.update({
      where: { id },
      data: updateData
    });
    
    return NextResponse.json({ success: true, item: updatedItem });
  } catch (error) {
    console.error('Update API Error:', error);
    return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
  }
}
