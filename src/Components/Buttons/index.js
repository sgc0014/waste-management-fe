import { Box, Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
export const ContainedButton = ({ children, showIcon = true, color, bgColor, setActiveTab }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-end",
      }}
      onClick={setActiveTab}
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
          cursor: "pointer",
        }}
      >
        {children} {showIcon ? <ChevronRightIcon /> : null}
      </Typography>
    </Box>
  );
};
export const BackButton = ({ onClick }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "flex-start",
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
        <ChevronLeftIcon /> Back
      </Typography>
    </Box>
  );
};
