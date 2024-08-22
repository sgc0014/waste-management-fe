import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import {
    Box,
    Checkbox,
    Collapse,
    FormControlLabel,
    Stack,
    styled,
    Typography
} from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";

 const FormAccordion = ({ ExpandView, title = "", defaultOpen = false }) => {
    const [open, setOpen] = useState(defaultOpen);
    const { t: translate } = useTranslation();
    return (
      <>
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          margin={'5px 0px 6px 0px'}
        >
          <Box display={"flex"} alignItems={"center"}>
            <FormControlLabel
              sx={{
                flexDirection: "row",
                marginRight: 0,
                marginLeft: "0",
                justifyContent: "space-between",
              }}
              control={
                <BpCheckbox checked={open} onClick={() => setOpen(!open)} />
              }
              label={
                <Typography
                  sx={{ color: (theme) => theme.palette.black1.light }}
                  fontWeight={400}
                  fontSize={'14px'}
                >
                  {translate(title)}
                </Typography>
              }
            />
          </Box>
          <Box>
            <Stack flexDirection={"column"}>
              <KeyboardArrowUp
                sx={{
                  fontSize: "14px",
                  transform: !open ? "rotate(0deg)" : "rotate(180deg)",
                }}
              />
              <KeyboardArrowDown
                sx={{
                  fontSize: "14px",
                  transform: !open ? "rotate(0deg)" : "rotate(180deg)",
                }}
              />
            </Stack>
          </Box>
        </Box>
        <Collapse in={open} collapsedSize={0}>
          <Box margin={"4px 0px 0px 12px"}>{ExpandView}</Box>
        </Collapse>
      </>
    );
  };
  export default FormAccordion
  const BpIcon = styled("span")(({ theme }) => ({
    borderRadius: 3,
    width: 16,
    height: 16,
    boxShadow:
      theme.palette.mode === "dark"
        ? "0 0 0 1px rgb(16 22 26 / 40%)"
        : "inset 0 0 0 1px rgba(16,22,26,.2), inset 0 -1px 0 rgba(16,22,26,.1)",
    backgroundColor: theme.palette.mode === "dark" ? "#394b59" : "#f5f8fa",
    backgroundImage:
      theme.palette.mode === "dark"
        ? "linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))"
        : "linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))",
    ".Mui-focusVisible &": {
      outline: "2px auto #7239EA",
      outlineOffset: 2,
    },
    "input:hover ~ &": {
      backgroundColor: theme.palette.mode === "dark" ? "#30404d" : "#ebf1f5",
    },
    "input:disabled ~ &": {
      boxShadow: "none",
      background:
        theme.palette.mode === "dark"
          ? "rgba(57,75,89,.5)"
          : "rgba(206,217,224,.5)",
    },
  }));
  
  const BpCheckedIcon = styled(BpIcon)({
    backgroundColor: "#7239EA",
    backgroundImage:
      "linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))",
    "&::before": {
      display: "block",
      width: 16,
      height: 16,
      backgroundImage:
        "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath" +
        " fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 " +
        "1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
      content: '""',
    },
    "input:hover ~ &": {
      backgroundColor: "#7239EA",
    },
  });
  
  // Inspired by blueprintjs
  function BpCheckbox(props) {
    return (
      <Checkbox
        sx={{
          "&:hover": { bgcolor: "transparent" },
        }}
        disableRipple
        color="default"
        checkedIcon={<BpCheckedIcon />}
        icon={<BpIcon />}
        inputProps={{ "aria-label": "Checkbox demo" }}
        {...props}
      />
    );
  }