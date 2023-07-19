import {
  KeyboardArrowDown,
  KeyboardArrowUp,
  Replay,
} from "@mui/icons-material";
import { Typography, styled } from "@mui/material";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import * as React from "react";

function valuetext(value) {
  return `${value}°C`;
}

const PrettoSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== "isMax",
})(({ isMax }) => ({
  color: isMax ? '#EF0C1A' : "#222222",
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
  hideMin = false,
  hideMax = false,
  width,
  customMaxValue = null,
  customMinValue = null
}) {
  const defaultMin = 20;
  const defaultMax = 60;
  const finalMin = customMinValue ? customMinValue : 0;
  const finaltMax = customMaxValue ? customMaxValue : 100;
  const [minValue, setMinValue] = React.useState(defaultMin);
  const [maxValue, setMaxValue] = React.useState(defaultMax);
  const [value, setValue] = React.useState([minValue, maxValue]);

  const handleChange = (event, newValue) => {
    setMinValue(newValue[0]);
    setMaxValue(newValue[1]);
    setValue(newValue);
  };

  React.useEffect(() => {
    setValue([minValue, maxValue]);
  }, [minValue, maxValue]);
  return (
    <Box display={"flex"} gap={"15px"} alignItems={"center"}>
      {!hideMin && (
        <Box
          width={"55px"}
          padding={"5px"}
          display={"inline-flex"}
          alignItems={"center"}
          border={"1px solid #E1E3EA"}
          borderRadius={"10px"}
        >
          <Box display={"flex"} flexDirection={"column"}>
            <Typography fontSize={"10px"} sx={{ color: "#222222" }}>
              Min
            </Typography>
            <Typography fontSize={"14px"} sx={{ color: "#222222" }}>
              {minValue}
            </Typography>
          </Box>
          <Box display={"flex"} alignItems={"center"} flexDirection={"column"}>
            <KeyboardArrowUp
              onClick={() => {
                if (minValue !== finaltMax) {

                  setMinValue((prev) => prev + 10)
                }
              }
              }
              sx={{ cursor: "pointer" }}
            />
            <KeyboardArrowDown
              sx={{ cursor: "pointer" }}
              onClick={() => {
                if (minValue !== finalMin) {

                  setMinValue((prev) => prev - 10)
                }
              }
              }
            />
          </Box>
          <Box></Box>
        </Box>
      )}
      <Box sx={{ width: width ? width : "320px" }}>
        <PrettoSlider
          value={value}
          onChange={handleChange}
          valueLabelDisplay="auto"
          getAriaValueText={valuetext}
          min={0}
          max={100}
          size="small"
          isMax={maxValue === finaltMax}
        />
      </Box>
      <Box display={"inline-flex"} alignItems={"center"}>
        <Box
          width={"55px"}
          padding={"5px"}
          display={"inline-flex"}
          alignItems={"center"}
          border={"1px solid #E1E3EA"}
          borderRadius={"10px"}
        >
          <Box display={"flex"} flexDirection={"column"}>
            <Typography fontSize={"10px"} sx={{ color: "#222222" }}>
              Max
            </Typography>
            <Typography fontSize={"14px"} sx={{ color: "#222222" }}>
              {maxValue}
            </Typography>
          </Box>
          <Box display={"flex"} alignItems={"center"} flexDirection={"column"}>
            <KeyboardArrowUp
              onClick={() => {
                if (maxValue !== finaltMax) {

                  setMaxValue((prev) => prev + 10)
                }
              }
              }
              sx={{ cursor: "pointer" }}
            />
            <KeyboardArrowDown
              sx={{ cursor: "pointer" }}
              onClick={() => {
                if (maxValue !== finalMin) {

                  setMaxValue((prev) => prev - 10)
                }
              }
              }
            />
          </Box>
          <Box></Box>
        </Box>
        <Replay
          fontSize={"small"}
          sx={{ cursor: "pointer" }}
          onClick={() => {
            setValue([defaultMin, defaultMax]);
          }}
        />
      </Box>
    </Box>
  );
}
