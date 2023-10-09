import {
  Button,
  Chip,
  Divider,
  MenuItem,
  Typography as MuiTypography,
  FormControlLabel,
  Select,
  TextField,
  Typography,
  styled,
  ClickAwayListener,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import React, { useEffect } from "react";
import Popper from "@mui/material/Popper";
import Fade from "@mui/material/Fade";
import { Box } from "@mui/system";
import { useState } from "react";
import fullSvg from "../../../../../../../../../assets/images/fullSvg.svg";
import emptySvg from "../../../../../../../../../assets/images/emptySvg.svg";
import mustSvg from "../../../../../../../../../assets/images/mustCollected.svg";
import offlineSvg from "../../../../../../../../../assets/images/offlineAltSvg.svg";
import sinceLastPickupSvg from "../../../../../../../../../assets/images/sinceLastPick.svg";

import { Add, Done, Edit, KeyboardArrowDown, Remove, Search } from "@mui/icons-material";
import successSvg from "../../../../../../../../../assets/images/success.svg";
import greenSuccessSvg from "../../../../../../../../../assets/images/greenSuccess.svg";
import errorSvg from "../../../../../../../../../assets/images/error.svg";
import CustomSlider from "./CustomSlider";
import Rule from "./Rule";
import { translate } from "@/helpers/common";
import { BackButton, ContainedButton, FillButton } from "@/Components/Buttons";
import { useDispatch, useSelector } from "react-redux";
import {
  saveWorkplanRuleSave,
  saveWorkplanThresholdSave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { pickUpRepeat, thresholdType } from "@/Helper";
import { toast } from "react-toastify";
import { SingleWasteCategory } from "../WasteCategory/WasteCategoryList";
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

const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));
const ThresholdAdd = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  selectedVechile,
  setSelectedVechile,
  thAction,
  setThAction,
  setMode,
}) => {
  const dispatch = useDispatch();
  const {
    threshold,
    newRule,
    ruleLoading,
    thresholdLoading,
    ruleList,
    selectedRuleList,
    thresholdList,
    target
  } = useSelector((state) => state.workplanReducer);
  const {
    name,
    threshold_type,
    thresholdValue,
    since_last_pickup_repeat_type,
    since_last_pickup_repeat,
    rules,
    customFullness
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

  const [thresholdName, setThresholdName] = useState(null);

  const [repeat, setRepeat] = useState("daily");
  const [period, setPeriod] = useState(1);

  const [modeRule, setModeRule] = useState("");

  const [enableTab, setEnableTab] = useState(null);

  const handleNameChange = (value) => {
    setThresholdName(value);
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
    console.log("save", selectedRuleList, thAction, thresholdList)
    if (selectedRuleList && selectedRuleList.length > 0) {

      if (thAction === "edit") {
        dispatch(
          setWorkplanAllFilter({
            thresholdList: [
              ...thresholdList?.filter((el) => el?.id !== threshold?.id),
              threshold,
            ],
          })
        );
        setMode("list");
      } else {
        console.log("thlist");
        dispatch(
          setWorkplanAllFilter({
            thresholdList: [...thresholdList, threshold],
          })
        );
        setMode("list");
      }
    }

    console.log("thAction", thAction);


    setThresholdName(null);

    console.log("testest", thresholdList, threshold, thAction);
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

  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mouseOver, setMouseOver] = React.useState(false);

  const handleClick = (event) => {
    event.stopPropagation();
    console.log("parent clck ");

    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  const [checkedRuleList, setCheckedRuleList] = useState([]);

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? "transition-popper" : undefined;
  const handleClose = () => {
    console.log("handleClose");
    setOpen(false);
  };

  const handleAddRule = (data) => {
    dispatch(
      setWorkplanAllFilter({
        selectedRuleList: [...selectedRuleList, data?.id],
      })
    );
  };
  const handleRemoveRule = (data) => {
    dispatch(
      setWorkplanAllFilter({
        selectedRuleList: selectedRuleList?.filter((el) => el !== data?.id),
      })
    );
  };

  const handleSelect = (e) => {
    console.log("checklist", e.target.value, checkedRuleList, selectedRuleList);
    if (e.target.checked) {
      setCheckedRuleList([...checkedRuleList, Number(e.target.value)]);
    } else {
      setCheckedRuleList(
        checkedRuleList.filter((el) => el !== Number(e.target.value))
      );
    }
  };
  React.useEffect(() => {
    setCheckedRuleList(selectedRuleList);
  }, []);

  React.useEffect(() => {
    dispatch(
      setWorkplanAllFilter({
        threshold: {
          ...threshold,
          rules: ruleList?.filter((el) => selectedRuleList?.includes(el?.id)),
        },
      })
    );
  }, [selectedRuleList]);

  console.log("checkrulelist", checkedRuleList);

  const [search, setSearch] = useState("");
  const [filtered, setfiltered] = useState([]);

  useEffect(() => {
    if (ruleList) {
      setfiltered(
        ruleList.filter((el) =>
          el?.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    } else {
      setfiltered([]);
    }
  }, [search,]);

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
              <Typography fontSize={"15px"} sx={{ fontWeight: "500" }}>
                {name}
              </Typography>
            ) : nameMode === "edit" ? (
              <StyledTextField
                placeholder="Set threshold name here"
                value={thresholdName}
                onChange={(e) => handleNameChange(e.target.value)}
                sx={{
                  "& fieldset": { border: "none" },
                  fontWeight: "500",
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
                    if (thresholdName) {
                      dispatch(
                        setWorkplanAllFilter({
                          threshold: {
                            ...threshold,
                            name: thresholdName,
                          },
                        })
                      );
                    }
                  }}
                />
                <img
                  src={errorSvg}
                  alt="error"
                  onChange={(e) => handleNameChange(null)}
                  style={{ cursor: "pointer" }}
                />
              </Box>
            )}
          </Box>
        </Box>
        <Box pr={"15px"}>
          <Typography fontSize={"12px"}>
            {translate("Last Updated")} : Monday 24 May 2023, 22:00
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
          {thresholdType.map((type, index) => (
            <Box>
              {console.log("threshold_type==>", threshold_type, type)}

              <TypeButton
                getColor={getColor}
                first={localStorage.getItem('language') === 'he' ? !!thresholdType.length - 1 : index === 0}
                last={localStorage.getItem('language') === 'he' ? index === 0 : thresholdType.length === index + 1}
                onClick={(e) =>
                  handleThresholdChange(type?.value, "threshold_type")
                }
                title={type?.label}
                active={threshold_type.includes(type?.value)}
              />
            </Box>
          ))}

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
      <Box p={"20px 0 20px 15px"} sx={{ height: "290px" }}>

        {threshold_type.includes("PICKUP") ? (
          <>
            <Box mt={"14px"}>
              <Typography fontSize={"12px"} sx={{ color: "#222222" }}>
                {translate("Set a rule with container that is Last Pickup")}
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
                {pickUpRepeat &&
                  pickUpRepeat.map((repeat) => (
                    <Chip
                      onClick={() => {
                        handleThresholdChange(
                          repeat?.value,
                          "since_last_pickup_repeat_type"
                        );
                      }}
                      sx={{
                        opacity:
                          since_last_pickup_repeat_type === repeat?.value
                            ? "1"
                            : "0.2",
                        border: "1px solid #181C32",
                      }}
                      variant="outlined"
                      label={<Typography1> {repeat?.label}</Typography1>}
                    />
                  ))}
              </Box>
              <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                <Typography4> {translate("Repeat every")}</Typography4>
                <Select
                  value={since_last_pickup_repeat}
                  label="Age"
                  onChange={(e) =>
                    handleThresholdChange(
                      e.target.value,
                      "since_last_pickup_repeat"
                    )
                  }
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
                  {since_last_pickup_repeat_type === "daily"
                    ? translate("Days")
                    : since_last_pickup_repeat_type === "weekly"
                      ? translate("Weeks")
                      : translate("Months")}
                </Typography4>
              </Box>
            </Box>
          </>
        ) : threshold_type.includes("MUST") ? (
          <>
            <Box mt={"14px"}>
              <Typography fontSize={"12px"} sx={{ color: "#222222" }}>
                {translate(
                  "Set a rule with container that is Must be Collected"
                )}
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
                {translate("Must Collected")} <br /> {translate("Container")}
              </Typography>
            </Box>
          </>
        ) : (
          <>
            <Box mt={"14px"}>
              <Typography fontSize={"12px"} sx={{ color: "#222222" }}>
                Set a rule with container that is {threshold_type}
              </Typography>
            </Box>
            <Box mt={"21px"}>
              <Box display={"flex"}
                gap={"20px"}
                alignItems={"center"}>
                <Typography
                  fontSize={"13px"}
                  fontWeight={500}
                  sx={{ color: "#181C32" }}
                >
                  {translate("Set")} {threshold_type} {translate("Range")}  ({` ${thresholdValue[1]} `}%)
                </Typography>
                <Box
                  justifyContent={"center"}
                  display={"flex"}
                  gap={"4px"}
                  alignItems={"center"}
                >
                  <IconButton
                    disabled={customFullness}
                    onClick={() => {
                      handleThresholdChange(true, "customFullness");

                    }}
                    sx={{
                      border: "1px solid #5E5E5E",
                      width: "32px",
                      height: "32px",
                    }}
                  >
                    <Add />
                  </IconButton>
                  <IconButton
                    disabled={!customFullness}
                    onClick={() => {

                      dispatch(
                        setWorkplanAllFilter({
                          threshold: {
                            ...threshold,
                            customFullness: false,
                            thresholdValue: [0, 0]
                          },
                        })
                      );
                    }}
                    sx={{
                      border: "1px solid #5E5E5E",
                      width: "32px",
                      height: "32px",
                    }}
                  >
                    <Remove />
                  </IconButton>
                </Box>
              </Box>

              <Box mt={"22px"}>
                <CustomSlider
                  currentValue={thresholdValue}
                  onValueChange={(value) =>
                    handleThresholdChange(value, "thresholdValue")
                  }
                  customMinValue={50}
                  customMaxValue={100}
                  active={customFullness}
                />
              </Box>
            </Box>
          </>
        )}

        <Divider />
        {console.log("rulelist", ruleList, selectedRuleList)}
        <Box mt={"21px"}
          pb={'36px'}
        >
          <Box>

            {ruleList
              ?.filter((el) =>
                selectedRuleList
                  ?.map((el) => (typeof el === "object" ? el?.id : el))
                  .includes(el?.id)
              )
              ?.map((rule) => (
                <SingleWasteCategory
                  edit={true}
                  key={rule?.id}
                  rule={rule}
                  setMode={setMode}
                  handleSelectThreshold={() => { }}
                  selectedRuleList={selectedRuleList}
                  handleAddRule={handleAddRule}
                  handleRemoveRule={handleRemoveRule}
                />
              ))}
          </Box>

          <Box
            m={"10px 0"}
            width={"max-content"}
            sx={{ cursor: "pointer" }}
            padding={"8px 16px 8px 22px"}
            bgcolor={"#FBFAFA"}
            border={"1px solid #DDDDDD"}
            borderRadius={"40px"}
            onClick={handleClick}

          >
            <Typography sx={{ whiteSpace: "noWrap" }}>
              {translate("+ Add Waste Category")}
            </Typography>
            {/* Popper */}
          </Box>
        </Box>

      </Box>

      <ClickAwayListener onClickAway={handleClose}>
        <Popper
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClosed={handleClose}
          // disableScrollLock={true}
          transition
          placement="bottom"
          style={{
            zIndex: "1800",
            marginLeft: "1rem",
          }}

        >
          {({ TransitionProps }) => (
            <Fade {...TransitionProps} timeout={350}>
              <Box
                sx={{
                  width: '350px',
                  overflow: 'hidden',
                  p: 3,
                  bgcolor: "background.paper",
                  boxShadow: "0px 0px 20px 10px rgba(0, 0, 0, 0.05)",
                  borderRadius: "10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "1.3rem",
                  maxHeight: "400px",
                  // width: "300px",
                  overflowY: "auto",

                  "&::-webkit-scrollbar": {
                    width: "4px",
                    height: "54px",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    background: "#B5B5C3",
                    borderRadius: "5px",
                  },
                }}
              >
                <Box width={'100%'} display={"flex"} flexDirection={"column"}>
                  <Box width={'100%'}  >
                    <TextField
                      sx={{ maxWidth: "100%" }}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search />
                          </InputAdornment>
                        ),
                        style: {
                          height: "33px",
                          borderRadius: "40px",
                        },
                      }}
                      placeholder={translate("Search")}
                    />
                  </Box>
                  <Box display={"flex"} flexDirection={"column"} maxHeight={'180px'} overflow={'auto'}>
                    {filtered?.map((el) => (
                      <FormControlLabel
                        sx={{
                          flexDirection: "row-reverse",
                          marginRight: 0,
                          marginLeft: "0",
                          justifyContent: "space-between",
                        }}
                        control={
                          <StyledCheckbox
                            isActive={true}
                            checked={
                              checkedRuleList?.includes(el?.id) ? true : false
                            }
                            onClick={handleSelect}
                            value={el?.id}
                          />
                        }
                        label={<CheckboxLabel>{el?.name}</CheckboxLabel>}
                      />
                    ))}
                  </Box>
                  <FillButton
                    onClick={() => {
                      setOpen(false);

                      dispatch(
                        setWorkplanAllFilter({
                          selectedRuleList: [...checkedRuleList],
                        })
                      );
                    }}
                    style={{ marginTop: '15px' }}
                  >
                    {translate("Apply")}
                  </FillButton>
                  {/* <Box
                      display={"flex"}
                      gap={"10px"}
                      alignItems={"center"}
                      p={"5px 19px 10px 0"}
                    >
                      <Button onClick={handleSelectAll} fullWidth>
                        <Typography5>
                          {isAllSelected
                            ? translate("Select")
                            : translate("Deselect")}{" "}
                          {translate("all")}
                        </Typography5>
                      </Button>
                    </Box> */}
                </Box>
              </Box>
            </Fade>
          )}
        </Popper>
      </ClickAwayListener>

      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        margin={"1rem 0"}
        bgColor={'#fff'}
        style={{
          background: '#fff',
          flexDirection: localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row'

        }}

        position={"absolute"}
        bottom={"-9px"}
        width={"96%"}
      >
        <BackButton
          onClick={() => {
            console.log("modeRule", modeRule, "enableTab", enableTab);

            setMode("list");
          }}
        />

        <ContainedButton
          disabled={ruleLoading || thAction === "view"}
          showIcon={false}
          bgColor="#A1A5B7"
          onClick={() => {
            handleSaveThreshold();
          }}
        >
          {translate("Save Reason")}
        </ContainedButton>
      </Box>
      {/* <Box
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
      </Box> */}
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
