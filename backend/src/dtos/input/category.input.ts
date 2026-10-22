import { Field, InputType, registerEnumType } from 'type-graphql';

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
  business = 'business',
  car = 'car',
  heart_pulse = 'heart_pulse',
  piggy_bank = 'piggy_bank',
  cart = 'cart',
  ticket = 'ticket',
  tool = 'tool',
  utensils = 'utensils',
  paw = 'paw',
  house = 'house',
  gift = 'gift',
  dumbbell = 'dumbbell',
  book = 'book',
  baggage = 'baggage',
  mailbox = 'mailbox',
  receipt = 'receipt',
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
