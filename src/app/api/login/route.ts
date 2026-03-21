import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, level, track, userType } = body;

    // Validation
    if (!name || (!level && userType === 'student')) {
      return NextResponse.json(
        { error: 'الاسم والمستوى الدراسي مطلوبان (Name and Level are required)' },
        { status: 400 }
      );
    }

    // Note: SQLite isn't feasible for persistence on Vercel without a persistent volume.
    // For this deployment, we log the registration and rely on localStorage for frontend persistence.
    console.log('User Login/Registration:', { name, level, track, userType, timestamp: new Date().toISOString() });

    return NextResponse.json({
      message: 'تم تسجيل الدخول بنجاح! (Login successful!)',
      success: true
    }, { status: 200 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'An internal server error occurred' },
      { status: 500 }
    );
  }
}
