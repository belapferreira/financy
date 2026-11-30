import { Field, GraphQLISODateTime, ID, Int, ObjectType } from 'type-graphql';

import { UserModel } from './user.model.js';

@ObjectType()
export class CategoryModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  title!: string;

  @Field(() => String)
  description!: string;

  @Field(() => String)
  icon!: string;

  @Field(() => String)
  color!: string;

  @Field(() => Number)
  transactionsCount!: number;

  @Field(() => Number, { nullable: true })
  transactionsBalance?: number;

  @Field(() => UserModel, { nullable: true })
  user?: UserModel;

  @Field(() => String)
  userId!: string;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;
}

@ObjectType()
export class CategorySummaryItem {
  @Field(() => String)
  title!: string;

  @Field(() => String)
  icon!: string;

  @Field(() => Int)
  transactionsCount!: number;
}

@ObjectType()
export class CategoryPageModel {
  @Field(() => [CategoryModel])
  items!: CategoryModel[];

  @Field(() => Int)
  total!: number;

  @Field(() => Int)
  totalPages!: number;

  @Field(() => Int)
  totalTransactions!: number;

  @Field(() => CategorySummaryItem, { nullable: true })
  mostUsedCategory!: CategorySummaryItem | null;
}

@ObjectType()
export class CategoryOptions {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  title!: string;
}
