import { createTheme } from '@mui/material/styles';

// カラーパレット
const colors = {
  primary: '#1E51A2',      // メインカラー（青）
  secondary: '#F3981E',    // サブカラー（オレンジ）
  accent: '#FF6B6B',       // CTAボタン用
  background: {
    white: '#FFFFFF',
    lightGray: '#F8F9FA',
    darkSection: '#1A1A1A',  // メルカリ風ダークセクション
  },
  text: {
    primary: '#2C3E50',
    secondary: '#7F8C8D',
    light: '#FFFFFF',
  },
  gray: {
    light: '#F5F5F5',
    medium: '#E0E0E0',
    dark: '#BDBDBD',
  },
  success: '#27AE60',
  warning: '#F39C12',
  error: '#E74C3C',
};

// MUIテーマ作成
const theme = createTheme({
  palette: {
    primary: {
      main: colors.primary,
      contrastText: colors.text.light,
    },
    secondary: {
      main: colors.secondary,
      contrastText: colors.text.light,
    },
    background: {
      default: colors.background.white,
      paper: colors.background.white,
    },
    text: {
      primary: colors.text.primary,
      secondary: colors.text.secondary,
    },
    error: {
      main: colors.error,
    },
    warning: {
      main: colors.warning,
    },
    success: {
      main: colors.success,
    },
  },
  typography: {
    fontFamily: [
      '游ゴシック体',
      'Yu Gothic',
      'YuGothic',
      'Noto Sans JP',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '3rem',
      fontWeight: 700,
      lineHeight: 1.2,
      '@media (max-width:600px)': {
        fontSize: '2rem',
      },
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 600,
      lineHeight: 1.3,
      '@media (max-width:600px)': {
        fontSize: '1.75rem',
      },
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.4,
      '@media (max-width:600px)': {
        fontSize: '1.5rem',
      },
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
      '@media (max-width:600px)': {
        fontSize: '1.25rem',
      },
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.7,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '50px',
          textTransform: 'none',
          fontWeight: 600,
          padding: '10px 24px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        contained: {
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          '&:hover': {
            boxShadow: '0 6px 25px rgba(0, 0, 0, 0.15)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
            transform: 'translateY(-4px)',
          },
        },
      },
    },
  },
});

// カスタムカラーをエクスポート（必要に応じて使用）
export const customColors = colors;

export default theme;

