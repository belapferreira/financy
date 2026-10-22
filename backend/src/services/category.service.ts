import { prismaClient } from '../../prisma/prisma.js';
import { CreateCategoryInput } from '../dtos/input/category.input.js';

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
}
