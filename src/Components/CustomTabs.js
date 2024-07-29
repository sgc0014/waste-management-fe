import { Tab, Tabs } from "@mui/material";
import { styled } from "@mui/system";

export const StyledTabs = styled((props) => (
  <Tabs
    {...props}
    TabIndicatorProps={{ children: <span className="MuiTabs-indicatorSpan" /> }}
  />
))(({ theme, whatSection, whomSection, customWidth = false }) => ({
  background: "#EBEBEB",
  borderRadius: "52px",
  padding: "4px 6px",
  display: "flex",

  width: customWidth
    ? customWidth
    : whomSection
    ? "390px"
    : whatSection
    ? "100%"
    : "708px",
  margin: "0 auto",
  "& .MuiTabs-indicator": {
    display: "flex",
    justifyContent: "center",
    backgroundColor: "transparent",
    display: "none",
  },
  "& .MuiTabs-indicatorSpan": {
    maxWidth: 0,
    width: "100%",
  },
  alignItems: "center",
  flexDirection:
    localStorage.getItem("language") === "he" ? "row-reverse" : "row",
}));

export const StyledTab = styled((props) => <Tab disableRipple {...props} />)(
  ({ theme, whatSection, whereSection,width }) => ({
    textTransform: whereSection ? "capitalize" : "none",
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.pxToRem(15),
    marginRight: theme.spacing(1),
    color: theme.palette.text.primary,
    paddingTop: "17px",
    paddingBottom: "17px",
    borderRadius: "52px",


    width:width ? width: whatSection ? "25%" : whereSection ? "33%" : "50%",
    "&.Mui-selected": {
      color: theme.palette.text.primary,
      background: "#fff",
    },
    "&.Mui-focusVisible": {
      backgroundColor: "rgba(100, 95, 228, 0.32)",
    },
  })
);
