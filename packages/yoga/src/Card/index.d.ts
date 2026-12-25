import type { ReactNode } from 'react';
import type { ButtonProps, ButtonTextProps } from '../Button';
import type { TagInformativeProps } from '../Tag';
import type { TextProps } from '../Text';
import type {
  ColorVariant,
  Component,
  IconNode,
  PolymorphicComponent,
  PropsWithoutRefOf,
  SystemProps,
} from '../shared/types';

export type CardProps = {
  ribbon?: {
    text?: string;
    variant?: ColorVariant | '';
  };
  children?: ReactNode;
  hasShadow?: boolean;
};

export type CardActionsProps = SystemProps & { children: ReactNode };

export type EventCardProps = PropsWithoutRefOf<
  'section',
  Omit<CardProps, 'children' | 'hasShadow'> & {
    event: {
      name?: string;
      place?: string;
      time?: string;
    };
    date: {
      day?: string;
      dayOfWeek?: string;
      month?: string;
    };
  }
>;

export type PlanCardProps = PropsWithoutRefOf<
  'article',
  {
    children?: ReactNode;
    discount?: string;
    variant?: string;
  }
>;

export type PlanCardContentProps = PropsWithoutRefOf<
  'div',
  SystemProps & {
    title: string;
    currency?: string;
    suffix?: string;
    price?: string;
    period?: string;
    description?: string;
    subtitle?: string;
    extra?: ReactNode;
    children?: ReactNode;
    badgeColor?: string;
  }
>;

export type PlanCardListItemProps = {
  text: ReactNode;
  icon?: IconNode;
  buttonProps?: PropsWithoutRefOf<'button', unknown>;
  onClick?: PropsWithoutRefOf<'button', unknown>['onClick'];
  children?: ReactNode;
  truncate?: boolean;
};

declare const Card: PolymorphicComponent<'section', CardProps> & {
  Header: PolymorphicComponent<'header', SystemProps>;
  Content: PolymorphicComponent<'div', SystemProps>;
  Actions: PolymorphicComponent<'footer', CardActionsProps>;
};

declare const EventCard: Component<EventCardProps>;

declare const PlanCard: Component<PlanCardProps> & {
  Actions: PolymorphicComponent<'footer', CardActionsProps>;
  Button: PolymorphicComponent<'button', ButtonProps>;
  ButtonText: PolymorphicComponent<'button', ButtonTextProps>;
  Content: Component<PlanCardContentProps>;
  List: PolymorphicComponent<'ul', unknown>;
  ListItem: Component<PlanCardListItemProps>;
  Subtitle: PolymorphicComponent<'p', TextProps>;
  Tag: PolymorphicComponent<'div', TagInformativeProps>;
};

export { Card, PlanCard, EventCard };
