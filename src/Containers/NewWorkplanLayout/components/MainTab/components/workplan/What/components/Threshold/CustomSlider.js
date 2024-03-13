import {
  KeyboardArrowDown,
  KeyboardArrowUp,
  Replay,
} from "@mui/icons-material";
import Tooltip from "@mui/material/Tooltip";
import { Typography, styled } from "@mui/material";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import * as React from "react";
import { translate } from "@/helpers/common";

function valuetext(value) {
  return `${value}°C`;
}

const PrettoSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== "isMax",
})(({ isMax }) => ({
  color: isMax ? "#EF0C1A" : "#222222",
  height: "2px",
  "& .MuiSlider-track": {
    border: "none",
  },
  "& .MuiSlider-thumb": {
    height: 24,
    width: 24,
    backgroundColor: "#fff",
    boxShadow: "0px 4px 4px 0px #00000040",
    border: "1px solid #E9E9ED",
    "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
      boxShadow: "0px 4px 4px 0px #00000040",
      border:
        "1px solid linear-gradient(180deg, #29ABE2 -19.39%, #2DA3E2 -7.78%, #3A8CE2 31.86%, #417FE2 69.48%, #447AE2 102.7%)",
    },
    "&:before": {
      display: "none",
    },
  },

  "& .MuiSlider-valueLabel": {
    lineHeight: 1.2,
    fontSize: 12,
    padding: 0,
    width: 32,
    height: 32,
    borderRadius: "50% 50% 50% 0",
    background:
      "linear-gradient(180deg, #29ABE2 -19.39%, #2DA3E2 -7.78%, #3A8CE2 31.86%, #417FE2 69.48%, #447AE2 102.7%)",
    transformOrigin: "bottom left",
    transform: "translate(50%, -100%) rotate(-45deg) scale(0)",
    "&:before": { display: "none" },
    "&.MuiSlider-valueLabelOpen": {
      transform: "translate(50%, -100%) rotate(-45deg) scale(1)",
    },
    "& > *": {
      transform: "rotate(45deg)",
    },
  },
}));

export default function CustomSlider({
  hideMin = true,
  hideMax = false,
  width,
  customMaxValue = null,
  customMinValue = null,
  currentValue = null,
  onValueChange,
  isRange = false,
  active = true,
}) {
  const finalMin = customMinValue ? customMinValue : 0;
  const finaltMax = customMaxValue ? customMaxValue : 100;
  const [value, setValue] = React.useState([finalMin, finaltMax]);
  console.log("finaltMax", finaltMax);
  React.useEffect(() => {
    if (currentValue !== null) {
      setValue(currentValue);
    } else {
      setValue([finalMin, finaltMax]);
    }
  }, [currentValue]);

  const handleChange = (event, newValue) => {
    if (!isRange) {
      setValue([0, newValue]);
    } else {
      setValue(newValue);
    }
  };
  const handleChangeCommit = (event, newValue) => {
    if (!isRange) {
      onValueChange([0, newValue]);
    } else {
      onValueChange(newValue);
    }
  };

  console.log("newValue", value[1]);
  return (
    <Box
      display={"flex"}
      gap={"15px"}
      alignItems={"center"}
      sx={{
        cursor: active ? "pointer" : "not-allowed",
        pointerEvents: active ? "auto" : "none",
        position: "relative",

        "&:after": {
          content: '""',
          width: active ? "0" : "100%",
          height: "100%",
          left: "-14px",
          top: "0",
          backgroundColor: "#FFFFFF",
          opacity: active ? 0 : 0.7,
          position: "absolute",
        },
      }}
    >
      {!hideMin && (
        <Box
          width={localStorage.getItem("language") === "he" ? "73px" : "55px"}

          padding={"5px"}
          display={"inline-flex"}
          alignItems={"center"}
          border={"1px solid #E1E3EA"}
          borderRadius={"10px"}
        >
          <Box display={"flex"} flexDirection={"column"}>
            <Typography fontSize={"10px"} sx={{ color: "#222222" }}>
              {translate("Min")}
            </Typography>
            <Typography fontSize={"14px"} sx={{ color: "#222222" }}>
              {value[0]}
            </Typography>
          </Box>
          <Box display={"flex"} alignItems={"center"} flexDirection={"column"}>
            <KeyboardArrowUp
              onClick={() => {
                if (value[0] !== finaltMax) {
                  setValue((prev) => [Number(prev[0]) + 10, Number(prev[1])]);
                }
              }}
              sx={{ cursor: "pointer" }}
            />
            <KeyboardArrowDown
              sx={{ cursor: "pointer" }}
              onClick={() => {
                if (value[1] !== finalMin) {
                  setValue((prev) => [Number(prev), Number(prev[1]) - 10]);
                }
              }}
            />
          </Box>
          <Box></Box>
        </Box>
      )}
      <Box sx={{ width: width ? width : "320px" }}>
        <PrettoSlider
          value={value[1]}
          onChangeCommitted={handleChangeCommit}
          onChange={handleChange}
          valueLabelDisplay="auto"
          // getAriaValueText={valuetext}
          min={finalMin}
          max={finaltMax}
          size="small"
          isMax={value === finaltMax}
        />
      </Box>
      <Box display={"inline-flex"} alignItems={"center"}>
        <Box
          width={localStorage.getItem("language") === "he" ? "73px" : "55px"}
          padding={"5px"}
          display={"inline-flex"}
          alignItems={"center"}
          border={"1px solid #E1E3EA"}
          borderRadius={"10px"}
        >
          <Box display={"flex"} flexDirection={"column"}>
            <Typography fontSize={"10px"} sx={{ color: "#222222" }}>
              {translate("Max")}
            </Typography>
            <Typography fontSize={"14px"} sx={{ color: "#222222" }}>
              {finaltMax}
            </Typography>
          </Box>
          <Box display={"flex"} alignItems={"center"} flexDirection={"column"}>
            <KeyboardArrowUp
              onClick={() => {
                if (value[1] !== finaltMax) {
                  setValue((prev) => [Number(prev), Number(prev[1]) + 10]);
                }
              }}
              sx={{ cursor: "pointer" }}
            />
            <KeyboardArrowDown
              sx={{ cursor: "pointer" }}
              onClick={() => {
                if (value[1] !== finalMin) {
                  setValue((prev) => [Number(prev), Number(prev[1]) - 10]);
                }
              }}
            />
          </Box>
          <Box></Box>
        </Box>
        <Replay
          fontSize={"small"}
          sx={{ cursor: "pointer" }}
          onClick={() => {
            setValue([0, 0]);
          }}
        />
      </Box>
    </Box>
  );
}
