import { LucideIcon } from 'lucide-react';

export type TitleCardActionVariantType =
  | 'default'
  | 'destructive'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'link';

export interface TitleCardActionType {
  label: string;
  icon?: LucideIcon;
  variant?: TitleCardActionVariantType;
  onClick: () => void;
  disabled?: boolean;
}
