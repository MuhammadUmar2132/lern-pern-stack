import prisma from '../config/prisma.js';

export const getAll = async () => {
  return await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      created_at: true,
    },
    orderBy: { created_at: 'desc' },
  });
};

export const getById = async (id) => {
  return await prisma.user.findUnique({
    where: { id: parseInt(id, 10) },
    select: {
      id: true,
      name: true,
      email: true,
      created_at: true,
    },
  });
};

export const getByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

export const create = async (name, email, passwordHash) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      password_hash: passwordHash,
    },
    select: {
      id: true,
      name: true,
      email: true,
      created_at: true,
    },
  });
};

export const update = async (id, name, email) => {
  try {
    return await prisma.user.update({
      where: { id: parseInt(id, 10) },
      data: {
        name,
        email,
      },
      select: {
        id: true,
        name: true,
        email: true,
        created_at: true,
      },
    });
  } catch (err) {
    if (err.code === 'P2025') return null;
    throw err;
  }
};

export const remove = async (id) => {
  try {
    return await prisma.user.delete({
      where: { id: parseInt(id, 10) },
      select: { id: true },
    });
  } catch (err) {
    if (err.code === 'P2025') return null;
    throw err;
  }
};

export default { getAll, getById, getByEmail, create, update, remove };
