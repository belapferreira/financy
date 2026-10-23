import { prismaClient } from '../../prisma/prisma.js';
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from '../dtos/input/category.input.js';
import { ResourceNotFoundError } from './errors/resource-not-found.js';

export class CategoryService {
  async createCategory(data: CreateCategoryInput, userId: string) {
    const category = await prismaClient.category.create({
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon,
        color: data.color,
        userId: userId,
      },
    });

    return category;
  }

  async listCategories(userId: string) {
    const categories = await prismaClient.category.findMany({
      where: { userId },
    });

    return categories;
  }

  async updateCategory(id: string, data: UpdateCategoryInput, userId: string) {
    const category = await prismaClient.category.findUnique({
      where: { id, userId },
    });

    if (!category) {
      throw new ResourceNotFoundError('Category');
    }

    const updatedCategory = await prismaClient.category.update({
      where: { id, userId },
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon,
        color: data.color,
      },
    });

    return updatedCategory;
  }

  async deleteCategory(id: string, userId: string) {
    const category = await prismaClient.category.findUnique({
      where: { id, userId },
    });

    if (!category) {
      throw new ResourceNotFoundError('Category');
    }

    await prismaClient.category.delete({
      where: { id, userId },
    });

    return true;
  }
}
