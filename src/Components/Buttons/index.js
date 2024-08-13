import { Box, Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
export const ContainedButton = ({
  children,
  showIcon = true,
  color,
  bgColor,
  setActiveTab,
  disabled = false,
  onClick,
}) => {
  const {t:translate} = useTranslation()

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-end",
        position: "relative",
        flexDirection:localStorage.getItem('language') === 'he'  ? 'row-reverse':'row'
      }}
      onClick={!disabled ? onClick ?? setActiveTab : () => {}}
      style={{ pointerEvents: disabled ? "none" : "auto" }}
    >
      <Typography
        sx={{
          height: "40px",
          fontSize: "16px",
          lineHeight: "24px",
          borderRadius: "40px",
          padding: "8px 13px",
          color: color ?? "secondary.main",
          backgroundColor: bgColor ?? "blue.dark",
          display: "flex",
          alignItems: "center",
          cursor: disabled ? "not-allowed" : "pointer",

          "&:after": {
            content: '""',
            position: "absolute",
            left: "0",
            top: "0",
            width: "100%",
            height: "100%",
            backgroundColor: "white",
            opacity: disabled ? 0.7 : 0,
            pointerEvents: "none",
            borderRadius: "40px",
          },
        }}
      >
        {children} {showIcon ? localStorage.getItem('language') === 'he' ?  <ChevronLeftIcon /> : <ChevronRightIcon /> : null}
      </Typography>
    </Box>
  );
};
export const BackButton = ({ onClick }) => {
  const {t:translate} = useTranslation()

  return (
    <Box
      sx={{
        display: "flex",
        alignItems:localStorage.getItem('language') === 'he' ? 'flex-end' : "flex-start",
        justifyContent:localStorage.getItem('language') === 'he' ? 'flex-end' : "flex-start",
        flexDirection: localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row'

      }}
      onClick={onClick}
    >
      <Typography
        sx={{
          height: "40px",
          fontSize: "16px",
          lineHeight: "24px",
          borderRadius: "40px",
          //   padding: "8px 13px 8px 20px",
          color: "black1.light",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          textDecoration: "underline",
        }}
      >
       { localStorage.getItem('language') === 'he' ?  <ChevronRightIcon /> : <ChevronLeftIcon />} {translate("Back")}
      </Typography>
    </Box>
  );
};

export const FillButton = ({
  customBg = "#238ECA",
  customColor = "#fff",
  radius = "6px",
  size = "14px",
  children,
  onClick,
  style,
  disabled = false,
}) => {
  return (
    <Box
      style={style}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: customBg,
        borderRadius: radius,
        cursor: "pointer",
        height: "44px",
        padding: "11px 8px 11px 7px",
      }}
      onClick={!disabled ? onClick : () => {}}
    >
      <Typography
        sx={{
          color: customColor,
          fontSize: size,
          textAlign: "center",
        }}
      >
        {children}
      </Typography>
    </Box>
  );
};
export const OutlinedButton = ({
  borderColor = "#238ECA",
  customColor = "#238ECA",
  radius = "6px",
  size = "14px",
  children,
  onClick,
}) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "transparent",
        border: `1px solid ${borderColor}`,
        borderRadius: radius,
        cursor: "pointer",
        height: "44px",
        padding: "11px 8px 11px 7px",
      }}
    >
      <Typography
        sx={{
          color: customColor,
          fontSize: size,
          textAlign: "center",
        }}
      >
        {children}
      </Typography>
    </Box>
  );
};
