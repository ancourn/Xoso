import { NextRequest } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    // Create a test project
    const project = await db.project.create({
      data: {
        title: 'My First Project',
        description: 'Created via API test',
        userId: 'dev-user-1', // match your dev user ID
        status: 'active',
        priority: 'medium',
        metadata: {
          createdVia: 'api-test',
          version: '1.0'
        }
      },
    });

    // Create a test note
    const note = await db.note.create({
      data: {
        title: 'Meeting Notes',
        content: 'Initial meeting notes for the project setup',
        userId: 'dev-user-1',
        tags: JSON.stringify(['meeting', 'setup', 'important']),
        metadata: {
          project: project.id,
          priority: 'high'
        }
      },
    });

    return Response.json({ 
      success: true, 
      project,
      note,
      message: 'Sample data created successfully!'
    });
  } catch (error) {
    console.error('Error creating sample data:', error);
    return Response.json({ 
      success: false, 
      error: 'Failed to create sample data' 
    }, { status: 500 });
  }
}