import { createTheme } from "@mui/material/styles";
import palette, { primary, buttonSecondary } from "./palette";
import typography from "./typography";

export const appTheme = createTheme({
  palette: palette,
  typography: typography,
  // direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          ...(ownerState.variant === "contained" &&
            ownerState.color === "primary" && {
              backgroundColor: primary,
              color: "#fff",
              borderRadius: "6.17px",
              boxShadow: "none",
            }),
          ...(ownerState.variant === "contained" &&
            ownerState.color === "secondary" && {
              backgroundColor: buttonSecondary,
              color: "#7E8299",
              borderRadius: "6.17px",
              fontFamily: "Poppins",
              boxShadow: "none",
              textTransform: "capitalize",
            }),
          ...(ownerState.variant === "contained" &&
            ownerState.color === "info" && {
              backgroundColor: "#009EF7",
              color: "#FFF",
              borderRadius: "6.17px",
              fontFamily: "Poppins",
              boxShadow: "none",
            }),
          ...(ownerState.variant === "contained" &&
            ownerState.color === "success" && {
              color: "#FFF",
              fontFamily: "Poppins",
              boxShadow: "none",
            }),
          ...(ownerState.variant === "outlined" &&
            ownerState.color === "info" && {
              color: "#B5B5C3",
              fontFamily: "Poppins",
              boxShadow: "none",
              border: "1px solid #D6D6D6",
              fontSize: "10px",
            }),
        }),
      },
    },
    MuiSelect: {
      root: ({ ownerState }) => ({
        background: "#F5F8FA",
      }),
    },
    MuiAutocomplete: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          background: "#F5F8FA",
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          boxShadow: "0px 0px 40px rgba(82, 63, 105, 0.15)",
          borderRadius: "6.17px",
        }),
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderColor: "#b2b3b5",
          borderRadius: "6.17px",
          borderwidth: "1px",
        }),
      },
    },
  },
});
