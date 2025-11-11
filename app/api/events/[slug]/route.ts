import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Event, { IEvent } from '@/database/event.model';

// Define route params type for Next.js 15+ App Router
interface RouteParams {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * GET /api/events/[slug]
 * Fetches a single event by its slug
 * 
 * @param request - Next.js request object (unused but required for signature)
 * @param context - Route context containing dynamic parameters
 * @returns JSON response with event data or error message
 */
export async function GET(
  request: NextRequest,
  context: RouteParams
): Promise<NextResponse<EventSuccessResponse | ErrorResponse>> {
  try {
    // Await the params promise (Next.js 15+ requirement)
    const { slug } = await context.params;

    // Validate slug parameter exists and is not empty
    if (!slug || typeof slug !== 'string' || slug.trim().length === 0) {
      return NextResponse.json(
        { 
          success: false,
          message: 'Slug parameter is required and must be a non-empty string' 
        },
        { status: 400 }
      );
    }

    // Normalize slug: trim whitespace and convert to lowercase
    const normalizedSlug = slug.trim().toLowerCase();

    // Validate slug format (alphanumeric with hyphens only)
    const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    if (!slugRegex.test(normalizedSlug)) {
      return NextResponse.json(
        { 
          success: false,
          message: 'Invalid slug format. Slug must contain only lowercase letters, numbers, and hyphens' 
        },
        { status: 400 }
      );
    }

    // Connect to database
    await connectToDatabase();

    // Query event by slug
    const event = await Event.findOne({ slug: normalizedSlug }).lean<IEvent>();

    // Handle event not found
    if (!event) {
      return NextResponse.json(
        { 
          success: false,
          message: `Event with slug "${normalizedSlug}" not found` 
        },
        { status: 404 }
      );
    }

    // Return successful response
    return NextResponse.json(
      { 
        success: true,
        message: 'Event fetched successfully',
        event 
      },
      { status: 200 }
    );

  } catch (error: unknown) {
    // Log error for debugging (server-side only)
    console.error('Error fetching event by slug:', error);

    // Handle mongoose-specific errors
    if (isMongooseError(error)) {
      return NextResponse.json(
        { 
          success: false,
          message: 'Database query failed',
          error: error.message 
        },
        { status: 500 }
      );
    }

    // Handle generic errors
    return NextResponse.json(
      { 
        success: false,
        message: 'An unexpected error occurred while fetching the event',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Type definitions for API responses
interface EventSuccessResponse {
  success: true;
  message: string;
  event: IEvent;
}

interface ErrorResponse {
  success: false;
  message: string;
  error?: string;
}

// Type guard for Mongoose errors
function isMongooseError(error: unknown): error is Error & { name: string } {
  return (
    error instanceof Error &&
    'name' in error &&
    typeof error.name === 'string' &&
    (error.name.includes('Mongoose') || error.name.includes('Mongo'))
  );
}
