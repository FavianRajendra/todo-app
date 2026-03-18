export type CardVariant = 'default' | 'elevated' | 'bordered' | 'ghost' | 'glass';

export interface UserPreferences {
  cardVariant: CardVariant;
  badgeSize: 'sm' | 'md';
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  cardVariant: 'default',
  badgeSize: 'sm',
};
