import prisma from '../config/prisma.js';

export const getAll = async () => {
  return await prisma.item.findMany({
    orderBy: { created_at: 'desc' },
  });
};

export const getById = async (id) => {
  return await prisma.item.findUnique({
    where: { id: parseInt(id, 10) },
  });
};

export const create = async (title, description, imageUrl) => {
  return await prisma.item.create({
    data: {
      title,
      description: description || null,
      image_url: imageUrl || null,
    },
  });
};

export const update = async (id, title, description, imageUrl) => {
  try {
    return await prisma.item.update({
      where: { id: parseInt(id, 10) },
      data: {
        title,
        description: description !== undefined ? description : undefined,
        image_url: imageUrl !== undefined ? imageUrl : undefined,
      },
    });
  } catch (err) {
    if (err.code === 'P2025') return null;
    throw err;
  }
};

export const remove = async (id) => {
  try {
    return await prisma.item.delete({
      where: { id: parseInt(id, 10) },
    });
  } catch (err) {
    if (err.code === 'P2025') return null;
    throw err;
  }
};

export default { getAll, getById, create, update, remove };
