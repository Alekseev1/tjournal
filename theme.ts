import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  // 1. Отключаем ripple (волны) глобально
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 8,
        },
      },
    },
    MuiPopover: {
      defaultProps: {
        // Здесь можно задать дефолтные пропсы, если нужно
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'inherit',
          fontSize: 16,
          transition: 'none',
          '&:active': {
            boxShadow:
              '0 1px 1px rgb(0 0 0 / 15%), 0 4px 7px rgb(0 0 0 / 0%), 0 -1px 0 rgb(0 0 0 / 5%), -1px 0 0 rgb(0 0 0 / 5%), 1px 0 0 rgb(0 0 0 / 5%)',
            transform: 'translateY(1px)',
          },
        },
        contained: {
          backgroundColor: 'white',
          boxShadow:
            '0 1px 1px rgb(0 0 0 / 15%), 0 4px 7px rgb(0 0 0 / 5%), 0 -1px 0 rgb(0 0 0 / 5%), -1px 0 0 rgb(0 0 0 / 5%), 1px 0 0 rgb(0 0 0 / 5%)',
          '&:hover': {
            backgroundColor: 'white',
            boxShadow:
              '0 1px 1px rgb(0 0 0 / 18%), 0 4px 7px rgb(0 0 0 / 8%), 0 -1px 0 rgb(0 0 0 / 8%), -1px 0 0 rgb(0 0 0 / 8%), 1px 0 0 rgb(0 0 0 / 15%)',
          },
        },
        containedPrimary: {
          backgroundColor: '#4683d9',
          '&:hover': {
            backgroundColor: '#437CCE',
          },
        },
      },
    },
  },

  // 2. Палитра цветов
  palette: {
    primary: {
      main: '#4683d9',
    },
    // Можно добавить secondary, error и т.д.
  },

  // 3. Типографика (опционально)
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    // fontSize: 14,
  },
});

export default theme;


