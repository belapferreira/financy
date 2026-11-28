import {
  Arg,
  FieldResolver,
  Mutation,
  Query,
  Resolver,
  Root,
  UseMiddleware,
} from 'type-graphql';

import {
  CreateCategoryInput,
  ListCategoriesFilterInput,
  UpdateCategoryInput,
} from '../dtos/input/category.input.js';
import { GraphqlUser } from '../graphql/decorators/user.decorator.js';
import { IsAuth } from '../middleware/auth.middleware.js';
import {
  CategoryModel,
  CategoryOptions,
  CategoryPageModel,
} from '../models/category.model.js';
import { UserModel } from '../models/user.model.js';
import { CategoryService } from '../services/category.service.js';
import { UserService } from '../services/user.service.js';

@Resolver(() => CategoryModel)
@UseMiddleware(IsAuth)
export class CategoryResolver {
  private categoryService = new CategoryService();
  private userService = new UserService();

  @Mutation(() => CategoryModel)
  async createCategory(
    @Arg('data', () => CreateCategoryInput) data: CreateCategoryInput,
    @GraphqlUser() user: UserModel
  ): Promise<CategoryModel> {
    return this.categoryService.createCategory(data, user.id);
  }

  @Query(() => CategoryPageModel)
  async listCategories(
    @GraphqlUser() user: UserModel,
    @Arg('filters', () => ListCategoriesFilterInput, { nullable: true })
    filters?: ListCategoriesFilterInput | null
  ): Promise<CategoryPageModel> {
    return this.categoryService.listCategories(user.id, filters ?? null);
  }

  @Query(() => [CategoryOptions])
  async listCategoriesOptions(
    @GraphqlUser() user: UserModel
  ): Promise<CategoryOptions[]> {
    return this.categoryService.listCategoriesOptions(user.id);
  }

  @Mutation(() => CategoryModel)
  async updateCategory(
    @Arg('id', () => String) id: string,
    @Arg('data', () => UpdateCategoryInput) data: UpdateCategoryInput,
    @GraphqlUser() user: UserModel
  ): Promise<CategoryModel> {
    return this.categoryService.updateCategory(id, data, user.id);
  }

  @Mutation(() => Boolean)
  async deleteCategory(
    @Arg('id', () => String) id: string,
    @GraphqlUser() user: UserModel
  ): Promise<boolean> {
    await this.categoryService.deleteCategory(id, user.id);
    return true;
  }

  @FieldResolver(() => UserModel)
  async user(@Root() category: CategoryModel): Promise<UserModel | null> {
    return this.userService.findUserById(category.userId);
  }
}
