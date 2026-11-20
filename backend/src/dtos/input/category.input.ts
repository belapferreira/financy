import { Field, InputType, Int, registerEnumType } from 'type-graphql';

export enum CategoryColor {
  green = 'green',
  blue = 'blue',
  purple = 'purple',
  pink = 'pink',
  red = 'red',
  orange = 'orange',
  yellow = 'yellow',
}

registerEnumType(CategoryColor, {
  name: 'CategoryColor',
  description: 'The color of the category',
});

export enum CategoryIcon {
  briefcase_business = 'briefcase_business',
  car_front = 'car_front',
  heart_pulse = 'heart_pulse',
  piggy_bank = 'piggy_bank',
  shopping_cart = 'shopping_cart',
  ticket = 'ticket',
  tool_case = 'tool_case',
  utensils = 'utensils',
  paw_print = 'paw_print',
  house = 'house',
  gift = 'gift',
  dumbbell = 'dumbbell',
  book_open = 'book_open',
  baggage_claim = 'baggage_claim',
  mailbox = 'mailbox',
  receipt_text = 'receipt_text',
}

registerEnumType(CategoryIcon, {
  name: 'CategoryIcon',
  description: 'The icon of the category',
});

@InputType()
export class CreateCategoryInput {
  @Field(() => String)
  title!: string;

  @Field(() => String)
  description!: string;

  @Field(() => CategoryIcon)
  icon!: CategoryIcon;

  @Field(() => CategoryColor)
  color!: CategoryColor;
}

@InputType()
export class UpdateCategoryInput {
  @Field(() => String, { nullable: true })
  title?: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => CategoryIcon, { nullable: true })
  icon?: CategoryIcon;

  @Field(() => CategoryColor, { nullable: true })
  color?: CategoryColor;
}

@InputType()
export class ListCategoriesFilterInput {
  @Field(() => Int, { nullable: true })
  page?: number;

  @Field(() => Int, { nullable: true })
  pageSize?: number;
}
