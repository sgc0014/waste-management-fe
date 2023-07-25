import {
  Button,
  Chip,
  Divider,
  MenuItem,
  Typography as MuiTypography,
  Select,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import { useState } from "react";
import fullSvg from "../../../../../../../../../assets/images/fullSvg.svg";
import emptySvg from "../../../../../../../../../assets/images/emptySvg.svg";
import mustSvg from "../../../../../../../../../assets/images/mustCollected.svg";
import offlineSvg from "../../../../../../../../../assets/images/offlineAltSvg.svg";
import sinceLastPickupSvg from "../../../../../../../../../assets/images/sinceLastPick.svg";

import { Done, Edit, KeyboardArrowDown } from "@mui/icons-material";
import successSvg from "../../../../../../../../../assets/images/success.svg";
import greenSuccessSvg from "../../../../../../../../../assets/images/greenSuccess.svg";
import errorSvg from "../../../../../../../../../assets/images/error.svg";
import CustomSlider from "./CustomSlider";
import Rule from "./Rule";
import { translate } from "@/helpers/common";
import { BackButton, ContainedButton } from "@/Components/Buttons";
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "18px",
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
}));

const Typography5 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 500,
  lineHeight: "23.5px",
}));

const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "13px",
  fontWeight: 400,
  lineHeight: "23.5px",
}));

const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  size: "small",

  maxWidth: "300px",
  width: "max-content",
  backgroundColor: "transparent",
  border: "none",
  outline: "none",

  "& .css-1t8l2tu-MuiInputBase-input-MuiOutlinedInput-input": {
    padding: "7px 10px",
  },

  "&:hover": {
    border: "none",
    outline: "none",
  },
}));
const ThresholdAdd = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  selectedVechile,
  setSelectedVechile,
  setMode,
}) => {
  const [active, setActive] = useState("Full");
  const [nameMode, setNameMode] = useState("view");

  const getColor =
    active === "Full"
      ? "#FC025F"
      : active === "Empty"
      ? "#FFBC51"
      : active === "Must"
      ? "#806CF8"
      : active === "Offline"
      ? "#7E8299"
      : "#4784CC";
  const getIcon =
    active === "Full"
      ? fullSvg
      : active === "Empty"
      ? emptySvg
      : active === "Must"
      ? mustSvg
      : active === "Offline"
      ? offlineSvg
      : sinceLastPickupSvg;

  const [thresholdName, setThresholdName] = useState("");
  const [repeat, setRepeat] = useState("daily");
  const [period, setPeriod] = useState(1);

  const [modeRule, setModeRule] = useState("");

  const [enableTab, setEnableTab] = useState(null);

  const handleNameChange = () => {
    if (thresholdName) {
      console.log("dd", thresholdName);
    }
  };
  return (
    <Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Box display={"inline-flex"} alignItems={"center"} gap={"10px"}>
          <Typography
            onClick={() => setMode("list")}
            sx={{ cursor: "pointer" }}
          >
            {"<"}
          </Typography>

          <Box display={"inline-flex"} alignItems={"center"} gap={"5px"}>
            {nameMode === "view" ? (
              <Typography fontSize={"15px"}>Set New Threshold</Typography>
            ) : nameMode === "edit" ? (
              <StyledTextField
                placeholder="Set threshold name here"
                value={thresholdName}
                onChange={(e) => setThresholdName(e.target.value)}
                sx={{
                  "& fieldset": { border: "none" },
                }}
                disableUnderline={false}
              />
            ) : (
              <Typography
                fontSize={"15px"}
                backgroundColor={"#E3E6E9"}
                padding={"5px 10px"}
                borderRadius={"7px"}
              >
                {thresholdName && thresholdName}
              </Typography>
            )}

            {nameMode === "view" || nameMode === "saved" ? (
              <Edit
                fontSize="small"
                onClick={() => setNameMode("edit")}
                style={{ cursor: "pointer" }}
              />
            ) : (
              <Box>
                <img
                  src={thresholdName ? greenSuccessSvg : successSvg}
                  alt="success"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setNameMode("saved");
                    handleNameChange();
                  }}
                />
                <img
                  src={errorSvg}
                  alt="error"
                  onClick={() => setThresholdName("")}
                  style={{ cursor: "pointer" }}
                />
              </Box>
            )}
          </Box>
        </Box>
        <Box pr={"15px"}>
          <Typography fontSize={"12px"}>
            Last Updated : Monday 24 May 2023, 22:00
          </Typography>
        </Box>
      </Box>

      <Box mt={"22px"}>
        <Box
          height={"58px"}
          justifyContent={"start"}
          display={"flex"}
          alignItems={"center"}
          pl={"10px"}
        >
          <Box>
            <TypeButton
              getColor={getColor}
              first={true}
              onClick={() => setActive("Full")}
              title={"Full"}
              active={active === "Full"}
            />
          </Box>

          <Box>
            <TypeButton
              getColor={getColor}
              onClick={() => setActive("Empty")}
              title={"Empty"}
              active={active === "Empty"}
            />
          </Box>
          <Box>
            <TypeButton
              getColor={getColor}
              onClick={() => setActive("Must")}
              title={"Must Collected"}
              active={active === "Must"}
            />
          </Box>
          <Box>
            <TypeButton
              getColor={getColor}
              onClick={() => setActive("Offline")}
              title={"Offline"}
              active={active === "Offline"}
            />
          </Box>
          <Box>
            <TypeButton
              getColor={getColor}
              last={true}
              onClick={() => setActive("Pickup")}
              title={"Since Last Pickup"}
              active={active === "Pickup"}
            />
          </Box>
          {
            <Box ml={"25px"}>
              <Box
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                width={"58px"}
                bgcolor={getColor}
                height={"100%"}
                padding={"15px 29px"}
                borderRadius={"12px"}
                opacity={active === "Pickup" ? 0 : 1}
              >
                <img
                  style={{
                    objectFit: "cover",
                    width: "22px",
                    height: "100%",
                  }}
                  src={getIcon}
                  alt="full"
                />
              </Box>
            </Box>
          }
        </Box>
      </Box>
      <Box p={"20px 0 20px 15px"}>
        {active === "Pickup" ? (
          <>
            <Box mt={"14px"}>
              <Typography fontSize={"12px"} sx={{ color: "#222222" }}>
                Set a rule with container that is Last Pickup
              </Typography>
            </Box>
            <Box mb={"29px"} mt={"29px"} textAlign={"center"}>
              <Typography5>
                {translate("Select Day, Week or Month")}
              </Typography5>
            </Box>
            <Box
              display={"flex"}
              flexDirection={"column"}
              alignItems={"center"}
              gap={"15px"}
            >
              <Box display={"flex"} gap={"5px"}>
                <Chip
                  onClick={() => {
                    setRepeat("daily");
                  }}
                  sx={{
                    opacity: repeat === "daily" ? "1" : "0.2",
                    border: "1px solid #181C32",
                  }}
                  variant="outlined"
                  label={<Typography1> {translate("Day")}</Typography1>}
                />
                <Chip
                  onClick={() => {
                    setRepeat("weekly");
                  }}
                  sx={{
                    opacity: repeat === "weekly" ? "1" : "0.2",
                    border: "1px solid #181C32",
                  }}
                  variant="outlined"
                  label={<Typography1> {translate("Week")}</Typography1>}
                />
                <Chip
                  onClick={() => {
                    setRepeat("monthly");
                  }}
                  sx={{
                    opacity: repeat === "monthly" ? "1" : "0.2",
                    border: "1px solid #181C32",
                  }}
                  variant="outlined"
                  label={<Typography1> {translate("Month")}</Typography1>}
                />
              </Box>
              <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                <Typography4> {translate("Repeat every")}</Typography4>
                <Select
                  value={period}
                  label="Age"
                  onChange={(e) => setPeriod(e.target.value)}
                  disablePortal
                  IconComponent={KeyboardArrowDown}
                  style={{ height: "35px", zIndex: 1301 }}
                >
                  <MenuItem value={1}>1</MenuItem>
                  <MenuItem value={2}>2</MenuItem>
                  <MenuItem value={3}>3</MenuItem>
                  <MenuItem value={4}>4</MenuItem>
                  <MenuItem value={5}>5</MenuItem>
                </Select>
                <Typography4 variant={"caption"}>
                  {repeat === "daily"
                    ? translate("Days")
                    : repeat === "weekly"
                    ? translate("Weeks")
                    : translate("Months")}
                </Typography4>
              </Box>
            </Box>
          </>
        ) : active === "Must" ? (
          <>
            <Box mt={"14px"}>
              <Typography fontSize={"12px"} sx={{ color: "#222222" }}>
                Set a rule with container that is Must be Collected
              </Typography>
            </Box>
            <Box
              mt={"21px"}
              display={"flex"}
              gap={"20px"}
              alignItems={"center"}
            >
              <Done sx={{ fill: "#7239EA", width: "28px", height: "25px" }} />
              <Typography
                fontSize={"13px"}
                fontWeight={500}
                sx={{ color: "#181C32" }}
              >
                Must Collected <br /> Container
              </Typography>
            </Box>
          </>
        ) : (
          <>
            <Box mt={"14px"}>
              <Typography fontSize={"12px"} sx={{ color: "#222222" }}>
                Set a rule with container that is {active}
              </Typography>
            </Box>
            <Box mt={"21px"}>
              <Typography
                fontSize={"13px"}
                fontWeight={500}
                sx={{ color: "#181C32" }}
              >
                Set {active} Range (%)
              </Typography>
              <Box mt={"22px"}>
                <CustomSlider customMinValue={0} customMaxValue={20} />
              </Box>
            </Box>
          </>
        )}

        <Box mt={"21px"}>
          <Divider />
          <Rule
            handleReset={handleReset}
            stateSelectedMeasure={stateSelectedMeasure}
            setSelectedMeasure={setSelectedMeasure}
            selectedVechile={selectedVechile}
            setSelectedVechile={setSelectedVechile}
            mode={modeRule}
            setMode={setModeRule}
            enableTab={enableTab}
            setEnableTab={setEnableTab}
          />
        </Box>
      </Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        marginBottom={"1rem"}
      >
        <BackButton
          onClick={() => {
            console.log("modeRule", modeRule, "enableTab", enableTab);
            if (modeRule === "view" || modeRule === "add") {
              if (enableTab !== null) {
                setEnableTab(null);
              } else {
                setMode("list");
              }
            } else {
              setMode("list");
            }
          }}
        />
        {modeRule === "add" ? (
          <ContainedButton
            showIcon={false}
            bgColor="#A1A5B7"
            onClick={() => setMode("list")}
          >
            Save Rule{" "}
          </ContainedButton>
        ) : modeRule === "view" ? null : (
          <ContainedButton showIcon={false} onClick={() => setMode("list")}>
            Save Threshold{" "}
          </ContainedButton>
        )}
      </Box>
    </Box>
  );
};

export const TypeButton = ({
  active,
  title,
  onClick,
  first = false,
  last = false,
  getColor,
}) => {
  return (
    <Box
      onClick={onClick}
      border={active ? `1px solid ${getColor}` : "1px solid #00000024"}
      boxShadow={active ? "0px 2px 8px 0px #00000080" : undefined}
      sx={{
        borderRadius: first
          ? "12px 0px 0px 12px"
          : last
          ? "0px 12px 12px 0px"
          : undefined,
        cursor: "pointer",
      }}
      bgcolor={active ? getColor : undefined}
      width={"111px"}
      height={"58px"}
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      p={"11px"}
      textAlign={"center"}
    >
      <Typography
        sx={{
          color: active ? "#fff" : "#222222B2",
          fontWeight: active ? "600" : "400",
          fontSize: active ? "13px" : "14px",
        }}
      >
        {title ?? "Full"}
      </Typography>
    </Box>
  );
};

export default ThresholdAdd;
