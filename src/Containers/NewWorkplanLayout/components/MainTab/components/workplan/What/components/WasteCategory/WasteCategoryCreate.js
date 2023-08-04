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
import Rule from "./Rule";
import { translate } from "@/helpers/common";
import { BackButton, ContainedButton } from "@/Components/Buttons";
import { useDispatch, useSelector } from "react-redux";
import {
  saveWorkplanRuleSave,
  saveWorkplanThresholdSave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { pickUpRepeat, thresholdType } from "@/Helper";
import { toast } from "react-toastify";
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
const WasteCategoryCreate = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  selectedVechile,
  setSelectedVechile,
  setMode,
}) => {
  const dispatch = useDispatch();
  const {
    threshold,
    newRule,
    ruleLoading,
    thresholdLoading,
    selectedRuleList,
    target,
  } = useSelector((state) => state.workplanReducer);
  const {
    name,
    threshold_type,
    thresholdValue,
    since_last_pickup_repeat_type,
    since_last_pickup_repeat,
    rules,
  } = threshold;

  const [active, setActive] = useState("Full");
  const [nameMode, setNameMode] = useState("view");

  const getColor = threshold_type.includes("FULL")
    ? "#FC025F"
    : threshold_type.includes("EMPTY")
    ? "#FFBC51"
    : threshold_type.includes("MUST")
    ? "#806CF8"
    : threshold_type.includes("OFFLINE")
    ? "#7E8299"
    : "#4784CC";

  const getIcon = threshold_type.includes("FULL")
    ? fullSvg
    : threshold_type.includes("EMPTY")
    ? emptySvg
    : threshold_type.includes("MUST")
    ? mustSvg
    : threshold_type.includes("OFFLINE")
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
  const handleThresholdChange = (value, field) => {
    dispatch(
      setWorkplanAllFilter({
        threshold: {
          ...threshold,
          [`${field}`]: value,
        },
      })
    );
  };

  const handleSaveThreshold = () => {
    if (selectedRuleList && selectedRuleList.length > 0) {
      const maxContainer = selectedRuleList?.reduce((acc, cur) => {
        acc += cur?.containers && cur?.containers?.length;
        return acc;
      }, 0);
      dispatch(
        setWorkplanAllFilter({
          target: {
            ...target,
            collectedContainerNumber: [0, maxContainer],
          },
        })
      );
    }

    if (!!name.length) {
      dispatch(
        saveWorkplanThresholdSave(() => {
          setMode("list");
        })
      );
    } else {
      toast.error("Please provide threshold name.");
    }
  };

  const handleSaveRule = () => {
    dispatch(
      saveWorkplanRuleSave(() => {
        dispatch(
          setWorkplanAllFilter({
            newRule: null,
          })
        );
      })
    );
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
              <Typography fontSize={"15px"} fontWeight={500}>
                Select Waste Category
              </Typography>
            ) : nameMode === "edit" ? (
              <StyledTextField
                placeholder="Set threshold name here"
                value={name}
                onChange={(e) => handleThresholdChange(e.target.value, "name")}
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
                {name && name}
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
                  src={name ? greenSuccessSvg : successSvg}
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
                  onChange={(e) => handleThresholdChange("", "name")}
                  style={{ cursor: "pointer" }}
                />
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      <Box>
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

      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        marginBottom={"1rem"}
      >
        <BackButton
          onClick={() => {
            console.log("modeRule", modeRule, "enableTab", enableTab);
            if (newRule) {
              if (enableTab !== null) {
                setEnableTab(null);
              } else {
                dispatch(
                  setWorkplanAllFilter({
                    newRule: null,
                  })
                );
              }
            } else {
              setMode("list");
            }
          }}
        />
        {newRule ? (
          <ContainedButton
            disabled={ruleLoading}
            showIcon={false}
            bgColor="#A1A5B7"
            onClick={() => handleSaveRule()}
          >
            Save Rule{" "}
          </ContainedButton>
        ) : (
          <ContainedButton
            disabled={thresholdLoading}
            showIcon={false}
            onClick={handleSaveThreshold}
          >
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

export default WasteCategoryCreate;
