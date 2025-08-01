export type ThemeType = 'theme1' | 'theme2' | 'theme3';

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  description: string;
}

export const THEMES: ThemeConfig[] = [
  {
    id: 'theme1',
    name: 'Theme 1',
    description: 'Minimalist Light - Clean and spacious design with light colors'
  },
  {
    id: 'theme2',
    name: 'Theme 2', 
    description: 'Professional Dark - Elegant dark theme with serif typography'
  },
  {
    id: 'theme3',
    name: 'Theme 3',
    description: 'Vibrant Creative - Colorful and playful design with unique layouts'
  }
];

export const DEFAULT_THEME: ThemeType = 'theme1';
