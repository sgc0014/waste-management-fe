import {
  Box,
  Button,
  Card,
  Divider,
  FormControlLabel,
  IconButton,
  LinearProgress,
  Popover,
  Typography,
  styled,
} from "@mui/material";
import React from "react";
import warnStatus from "../../../../assets/images/warnStatus.svg";
import successStatus from "../../../../assets/images/successStatus.svg";
import errorStatus from "../../../../assets/images/errorStatus.svg";
import warningCircle from "../../../../assets/images/warningCircle.svg";
import successCircle from "../../../../assets/images/successCircle.svg";
import errorCircle from "../../../../assets/images/errorCircle.svg";
import { FilterAlt } from "@mui/icons-material";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { translate } from "@/helpers/common";

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: "uppercase",
  fontSize: "14px",
  fontWeight: 600,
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

const Typography5 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: "#B5B5C3",
}));
function WorkplanDetails() {
  const [selectOption, setSelectOption] = React.useState([
    "COLLECTED CONTAINERS",
    "MISSED CONTAINERS",
    "SKIPPED CONTAINERS",
    "UNPLANNED COLLECTED",
    "WORKPLAN DURATION",
  ]);
  const [selectedOption, setSelectedOption] = React.useState([
    "COLLECTED CONTAINERS",
    "MISSED CONTAINERS",
    "SKIPPED CONTAINERS",
    "UNPLANNED COLLECTED",
    "WORKPLAN DURATION",
  ]);
  const [isAllSelected, setIsAllSelected] = React.useState(true);

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleSelect = (e) => {
    if (e.target.checked) {
      setSelectedOption([...selectedOption, e.target.value]);
    } else {
      setSelectedOption(selectedOption.filter((el) => el !== e.target.value));
    }
  };
  const handleSelectAll = (e) => {
    // console.log("handleSelectAll", e.target);
    setIsAllSelected(!isAllSelected);
    if (isAllSelected) {
      setSelectedOption(selectOption);
    } else {
      setSelectedOption([]);
    }
  };

  console.log("selected", selectedOption);
  return (
    <div>
      <Card>
        <Box p={2}>
          <Box textAlign={"left"}>
            <Typography fontSize={"18px"}>Details</Typography>
            <Box
              width={"100%"}
              display={"flex"}
              justifyContent={"space-between"}
              alignItems={"center"}
              p={"10px 0"}
            >
              <Typography color={"grey4.main"}>
                Workplan{" "}
                <Typography color="success.main" component="span">
                  3453-454534
                </Typography>{" "}
              </Typography>
              <Box
                display={"flex"}
                gap={"10px"}
                justifyContent={"space-between"}
                alignItems={"center"}
                p={"10px 0"}
              >
                <Box
                  p={"10px"}
                  borderRadius={"20px"}
                  sx={{
                    border: (theme) =>
                      `1px solid ${theme.palette.success.main}`,
                    borderRadius: "6px",
                    color: "success.main",
                  }}
                >
                  Completed
                </Box>
                <IconButton
                  sx={{ background: (theme) => theme.palette.grey2.main }}
                  onClick={handleClick}
                >
                  <FilterAlt />
                </IconButton>
                <Popover
                  id={"1"}
                  open={open}
                  anchorEl={anchorEl}
                  onClose={handleClose}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                  disableScrollLock={true}
                  PaperProps={{
                    sx: {
                      boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
                      borderRadius: "6px",
                      marginTop: "6px",
                      padding: "24px 2px 2px 19px",
                      width: "209px",
                    },
                  }}
                >
                  <Box display={"flex"} flexDirection={"column"}>
                    <Box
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
                    </Box>

                    {selectOption?.map((option, index) => {
                      return (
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
                                selectedOption?.includes(option) ? true : false
                              }
                              onClick={handleSelect}
                              value={option}
                            />
                          }
                          label={<CheckboxLabel>{option}</CheckboxLabel>}
                        />
                      );
                    })}
                  </Box>
                </Popover>
              </Box>
            </Box>

            {selectedOption.includes("COLLECTED CONTAINERS") && <InfoRow />}
            {selectedOption.includes("MISSED CONTAINERS") && (
              <InfoRow type="warn" />
            )}
            {selectedOption.includes("SKIPPED CONTAINERS") && (
              <InfoRow type="error" />
            )}
            {selectedOption.includes("UNPLANNED COLLECTED") && (
              <InfoRow type="unplanned" />
            )}
            {selectedOption.includes("WORKPLAN DURATION") && <InfoRow1 />}

            <Box></Box>
          </Box>
        </Box>
      </Card>
    </div>
  );
}

const InfoRow1 = ({ type = "success" }) => {
  return (
    <>
      <Box pt={"15px"}>
        <Divider />
      </Box>

      <Box p={"15px 20px"}>
        <StyledTypo>WORKPLAN DURATION</StyledTypo>
      </Box>
      <Box
        gap={"10px"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-around"}
      >
        <img
          src={
            type === "success"
              ? successStatus
              : type === "warn"
              ? warnStatus
              : errorStatus
          }
          alt={"success"}
        />
        <Box display={"flex"} flexDirection={"column"}>
          <Typography color="grey11.main" fontSize={"13px"} fontWeight={"300"}>
            Est. Time
          </Typography>
          <Typography fontWeight={"600"} fontSize={"14px"}>
            10:00
          </Typography>
        </Box>
        <Box display={"flex"} flexDirection={"column"}>
          <Typography color="grey11.main" fontSize={"13px"} fontWeight={"300"}>
            |
          </Typography>
        </Box>
        <Box display={"flex"} flexDirection={"column"}>
          <Typography color="grey11.main" fontSize={"13px"} fontWeight={"300"}>
            Planned Collected
          </Typography>
          <Typography fontWeight={"600"} fontSize={"14px"}>
            80
          </Typography>
        </Box>

        <img
          src={
            type === "success"
              ? successCircle
              : type === "warn"
              ? warningCircle
              : errorCircle
          }
          alt={"success"}
        />

        <Box display={"flex"} flexDirection={"column"}>
          <Typography color="grey11.main" fontSize={"13px"} fontWeight={"300"}>
            Performance
          </Typography>
          <Box display={"flex"} alignItems={"center"}>
            <Typography fontWeight={"600"} fontSize={"14px"}>
              80
            </Typography>
            <Box sx={{ color: "#FFC530" }}>
              <LinearProgress
                color={"success"}
                sx={{ height: "12px", borderRadius: "12px" }}
                variant="determinate"
                value={100}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};
const InfoRow = ({ type = "success" }) => {
  return (
    <>
      <Box pt={"15px"}>
        <Divider />
      </Box>

      <Box p={"15px 20px"}>
        <StyledTypo>
          {type === "success"
            ? "collected containers"
            : type === "warn"
            ? "missed containers"
            : type === "unplanned"
            ? "UNPLANNED COLLECTED"
            : "Skipped containers"}
        </StyledTypo>
      </Box>
      <Box
        gap={"10px"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-around"}
      >
        <img
          src={
            type === "success"
              ? successStatus
              : type === "warn"
              ? warnStatus
              : errorStatus
          }
          alt={"success"}
        />
        <Box display={"flex"} flexDirection={"column"}>
          <Typography color="grey11.main" fontSize={"13px"} fontWeight={"300"}>
            {type === "success"
              ? "Planned"
              : type === "warn"
              ? "Missed"
              : "Skipped"}
          </Typography>
          <Typography fontWeight={"600"} fontSize={"14px"}>
            100
          </Typography>
        </Box>
        <Box display={"flex"} flexDirection={"column"}>
          <Typography color="grey11.main" fontSize={"13px"} fontWeight={"300"}>
            |
          </Typography>
        </Box>
        <Box display={"flex"} flexDirection={"column"}>
          <Typography color="grey11.main" fontSize={"13px"} fontWeight={"300"}>
            Target
          </Typography>
          <Typography fontWeight={"600"} fontSize={"14px"}>
            80
          </Typography>
        </Box>

        <img
          src={
            type === "success"
              ? successCircle
              : type === "warn"
              ? warningCircle
              : errorCircle
          }
          alt={"success"}
        />
        <Box display={"flex"} flexDirection={"column"}>
          <Typography color="grey11.main" fontSize={"13px"} fontWeight={"300"}>
            Actual
          </Typography>
          <Typography fontWeight={"600"} fontSize={"14px"}>
            100
          </Typography>
        </Box>

        <Box display={"flex"} flexDirection={"column"}>
          <Typography color="grey11.main" fontSize={"13px"} fontWeight={"300"}>
            Performance
          </Typography>
          <Box display={"flex"} alignItems={"center"}>
            <Typography fontWeight={"600"} fontSize={"14px"}>
              80
            </Typography>
            <Box sx={{ color: "#FFC530" }}>
              <LinearProgress
                color={"success"}
                sx={{ height: "12px", borderRadius: "12px" }}
                variant="determinate"
                value={100}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default WorkplanDetails;
