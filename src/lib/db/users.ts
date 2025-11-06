import { prisma } from '@/lib/prisma';

export async function getUserByUserId(id: string) {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      spotifyId: true,
      spotifyAccessToken: true,
      spotifyRefreshToken: true,
      spotifyScopes: true,
      spotifyTokenExpiry: true

    }
  });
  
  if (!user) {
    throw new Error('User not found');
  }
  
  return user;
}

export async function getSpotifyIdByUserId(id: string) {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      spotifyId: true,
    }
  });
  
  if (!user) {
    throw new Error('User not found');
  }
  
  return user;
}