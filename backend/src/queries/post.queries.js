import prisma from '../config/prisma.js';

export const getAll = async () => {
  return await prisma.post.findMany({
    orderBy: { created_at: 'desc' },
  });
};

export const getById = async (id) => {
  return await prisma.post.findUnique({
    where: { id: parseInt(id, 10) },
  });
};

export const getByUserId = async (userId) => {
  return await prisma.post.findMany({
    where: { user_id: parseInt(userId, 10) },
    orderBy: { created_at: 'desc' },
  });
};

export const create = async (userId, title, content, imageUrl) => {
  return await prisma.post.create({
    data: {
      user_id: parseInt(userId, 10),
      title,
      content: content || null,
      image_url: imageUrl || null,
    },
  });
};

export const update = async (id, title, content, imageUrl) => {
  try {
    return await prisma.post.update({
      where: { id: parseInt(id, 10) },
      data: {
        title,
        content: content !== undefined ? content : undefined,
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
    return await prisma.post.delete({
      where: { id: parseInt(id, 10) },
    });
  } catch (err) {
    if (err.code === 'P2025') return null;
    throw err;
  }
};

export default { getAll, getById, getByUserId, create, update, remove };
