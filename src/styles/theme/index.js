
import { createTheme } from "@mui/material/styles";
import palette, { buttonPrimary, buttonSecondary } from "./palette";
import typography from "./typography";

export const appTheme = createTheme({
  palette: palette,
  typography: typography,
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          ...(ownerState.variant === 'contained' &&
            ownerState.color === 'primary' && {
            backgroundColor: buttonPrimary,
            color: '#fff',
            borderRadius: '6.17px',
            boxShadow: 'none'

          }),
          ...(ownerState.variant === 'contained' &&
            ownerState.color === 'secondary' && {
            backgroundColor: buttonSecondary,
            color: '#7E8299',
            borderRadius: '6.17px',
            fontFamily: 'Poppins',
            boxShadow: 'none'

          }),
        }),
      },
    },
    MuiSelect: {
      root: ({ ownerState }) => ({
        background: '#F5F8FA'

      }),

    },
    MuiAutocomplete: {

      styleOverrides: {
        root: ({ ownerState }) => ({
          background: '#F5F8FA'

        }),
      }
    }
  },
});
