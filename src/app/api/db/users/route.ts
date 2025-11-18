import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { SpotifyUser } from '@/types';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';

export async function GET(request: Request) {
  try {

  
  const session = await getServerSession(authOptions);

  const { searchParams } = new URL(request.url);

  const id = searchParams.get('id');
  const spotifyId = searchParams.get('spotifyId');
  const name = searchParams.get('name');
  const email = searchParams.get('email');

  const where: Prisma.UserWhereInput = {};

  if (id) {
    where.id = id;
  }

  if (spotifyId) {
    where.spotifyId = spotifyId;
  }

  if (name) {
    where.name = {
      contains: name,
      mode: 'insensitive',
    };
  }

  if (email) {
    where.email = {
      equals: email,
      mode: 'insensitive', // Makes it case-insensitive
    };
  }

  let user = null;

  if (spotifyId) {
    user = await prisma.user.findUnique({
      where: { spotifyId },
    });
  } else if (id) {
    user = await prisma.user.findUnique({
      where: { id },
    });
  } else if (email) {
    user = await prisma.user.findUnique({
      where: { email },
    });
  } else if (name) {
    user = await prisma.user.findFirst({
      where: {
        name: {
          contains: name,
          mode: 'insensitive',
        },
      },
    });
  }

  if (!user) {
    return NextResponse.json(
      { error: 'User not found' },
      { status: 404 }
    );
  }

  return NextResponse.json(user);
} catch (error) {
  console.error('Error fetching user:', error);
  return NextResponse.json(
    { error: 'Failed to fetch user' },
    { status: 500 }
  );
}

}