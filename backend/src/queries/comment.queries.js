import prisma from '../config/prisma.js';

export const getByPostId = async (postId) => {
  return await prisma.comment.findMany({
    where: { post_id: parseInt(postId, 10) },
    orderBy: { created_at: 'desc' },
  });
};

export const getById = async (id) => {
  return await prisma.comment.findUnique({
    where: { id: parseInt(id, 10) },
  });
};

export const create = async (postId, userId, message) => {
  return await prisma.comment.create({
    data: {
      post_id: parseInt(postId, 10),
      user_id: parseInt(userId, 10),
      message,
    },
  });
};

export const update = async (id, message) => {
  try {
    return await prisma.comment.update({
      where: { id: parseInt(id, 10) },
      data: { message },
    });
  } catch (err) {
    if (err.code === 'P2025') return null;
    throw err;
  }
};

export const remove = async (id) => {
  try {
    return await prisma.comment.delete({
      where: { id: parseInt(id, 10) },
    });
  } catch (err) {
    if (err.code === 'P2025') return null;
    throw err;
  }
};

export default { getByPostId, getById, create, update, remove };
