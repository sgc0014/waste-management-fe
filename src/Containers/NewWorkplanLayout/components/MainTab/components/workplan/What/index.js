import { Typography as MuiTypography, Paper, styled } from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React, { useState } from "react";

import { translate } from "@/helpers/common";
import { useDispatch, useSelector } from "react-redux";
import {
  StyledTab,
  StyledTabs,
} from "../../../../../../../Components/CustomTabs";
import { BackButton } from "@/Components/Buttons";
import { setAllFilter } from "../../../../../../../Redux/Action/mapAction";
import { setWorkplanAllFilter } from "../../../../../../../Redux/Action/workplanAction";
import styles from "../../../../../layout.module.css";
import Wrapper from "../Wrapper";
import MeasuresComponent from "./components/Measures";
import Target from "./components/Target";
import ThresholdComponent from "./components/Threshold";
import Logic from "./components/Logic";
import WasteCategory from "./components/WasteCategory";

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "22.5px",
}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 500,
  lineHeight: "18px",
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 500,
  lineHeight: "18px",
}));

function What({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateGroupBy,
  setStateGroupBy,
  newWorkplanMode,
  selectedVechile,
  setSelectedVechile,
  enableEdit,
  visited,
}) {
  const dispatch = useDispatch();

  const {
    type,
    showWorkplanRoute,
    selectedWorkplan,
    thresholdTab: value,
    previewMode,
  } = useSelector((state) => state.workplanReducer);
  const anchorRef = React.useRef(null);

  // const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    console.log("currentTab", newValue);
    // setValue(newValue);
    dispatch(
      setWorkplanAllFilter({
        thresholdTab: newValue,
      })
    );
  };

  const handleShow = () => {
    if (selectedWorkplan) {
      dispatch(
        setWorkplanAllFilter({
          showWorkplanRoute: true,
          previewWorkplan: false,
        })
      );
    } else {
      // dispatch(setWorkplanAllFilter({
      //   showWorkplanRoute: false,
      //   previewWorkplan: true
      // }))
    }
    setActiveTab(null);
    toggleExpand();
  };
  const handleHide = () => {
    dispatch(
      setWorkplanAllFilter({
        showWorkplanRoute: false,
        selectedWorkplan: null,
        previewWorkplan: false,
      })
    );
    dispatch(
      setAllFilter({
        resetMap: true,
      })
    );
    handleReset();
    // toggleExpand()
    setActiveTab(null);
  };
  const { selectedCity, selectedZone, selectedLocation } = useSelector(
    (state) => state.workplanReducer
  );
  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();
              setTimeout(() => {
                visited && visited?.length > 0 && visited.includes("what")
                  ? setActiveTab("what")
                  : setActiveTab("where");
              }, 200);
            }}
            position={"relative"}
            sx={{}}
            className={styles.box}
          >
            <Typography color="black"> {translate("What")}</Typography>

            {/* <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
              flexDirection={"row"}
              gap={"5px"}
            >
              <Typography color="black"> {translate("What")}</Typography>
              <IconButton
                onClick={handleHide}
                sx={{
                  background:
                    "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
                }}
              >
                <img src={charger} alt={"charger"} />
              </IconButton>
            </Box> */}
          </Box>
        ) : (
          <Box
            onClick={() => {
              visited && visited?.length > 0 && visited.includes("what")
                ? setActiveTab("what")
                : setActiveTab("where");
            }}
            position={"relative"}
            className={clsx(styles.normalBox1, {
              [styles.active]: activeTab === "what",
            })}
          >
            <Box
              display={"flex"}
              gap={"32px"}
              justifyContent="space-between"
              alignItems={"center"}
            >
              <Box>
                <Typography1 color="black">{translate("What")} </Typography1>
                {activeTab !== "what" ? (
                  <Typography1 color="black">
                    {" "}
                    {translate("Measure")}
                  </Typography1>
                ) : (
                  <Typography2 color="black">
                    {translate("Threshold")}
                  </Typography2>
                )}
              </Box>
              {/* <Box>
                <Button
                  sx={{
                    borderRadius: "40px",
                    background:
                      "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
                  }}
                  variant="contained"
                  onClick={handleShow}
                  disabled={newWorkplanMode}
                >
                  <img src={charger} alt="charger" />
                  <Typography variant={"subtitle1"} sx={{ marginLeft: "6px" }}>
                    {translate("Show")}
                  </Typography>
                </Button>
              </Box> */}
            </Box>
          </Box>
        )}
      </Box>
      <Wrapper
        expand={expand}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={"what"}
        placement={"bottom"}
      >
        <Box
          component={Paper}
          style={{ borderRadius: "30px" }}
          width={"775px"}
          boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
          margin={"2rem auto"}
          maxHeight={"716px"}
        >
          <Box p={"20px"}>
            {enableEdit ? (
              <StyledTabs
                value={value}
                onChange={handleChange}
                whatSection={true}
              >
                {value === 0 ? (
                  <StyledTab
                    whereSection={true}
                    label={translate("Waste Category")}
                  />
                ) : value === 1 ? (
                  <StyledTab
                    whereSection={true}
                    label={translate("Collection Reason")}
                    sx={{
                      color: "text.primary",
                      background: "#fff",
                    }}
                    style={{ pointerEvents: "none" }}
                  />
                ) : value === 2 ? (
                  <StyledTab
                    whereSection={true}
                    label={translate("Collection Logic")}
                    style={{ pointerEvents: "none" }}
                    sx={{
                      color: "text.primary",
                      background: "#fff",
                    }}
                  />
                ) : value === 3 ? (
                  <StyledTab
                    whereSection={true}
                    label={translate("Collection Target")}
                    style={{ pointerEvents: "none" }}
                    sx={{
                      color: "text.primary",
                      background: "#fff",
                    }}
                  />
                ) : (
                  " "
                )}
              </StyledTabs>
            ) : (
              <StyledTabs
                value={value}
                onChange={handleChange}
                whatSection={true}
              >
                <StyledTab
                  whatSection={true}
                  label={
                    <Typography sx={{ textAlign: "center" }}>
                      {translate("Waste")} <br /> {translate("Category")}
                    </Typography>
                  }
                />
                <StyledTab
                  whatSection={true}
                  label={
                    <Typography sx={{ textAlign: "center" }}>
                      {translate("Collection")} <br /> {translate("Reason")}
                    </Typography>
                  }
                />

                <StyledTab
                  whatSection={true}
                  label={
                    <Typography sx={{ textAlign: "center" }}>
                      {translate("Collection")} <br /> {translate("Logic")}
                    </Typography>
                  }
                />
                <StyledTab
                  whatSection={true}
                  label={
                    <Typography sx={{ textAlign: "center" }}>
                      {translate("Collection")} <br /> {translate("Target")}
                    </Typography>
                  }
                />
              </StyledTabs>
            )}
          </Box>

          <Box height={"53vh"} overflow={"auto"}>
            <Box p={"0 20px"} height={"433px"}>
              {value === 0 ? (
                <WasteCategory
                  handleReset={handleReset}
                  stateSelectedMeasure={stateSelectedMeasure}
                  setSelectedMeasure={setSelectedMeasure}
                  selectedVechile={selectedVechile}
                  setSelectedVechile={setSelectedVechile}
                  setActiveTab={setActiveTab}
                />
              ) : value === 1 ? (
                <ThresholdComponent
                  handleReset={handleReset}
                  stateSelectedMeasure={stateSelectedMeasure}
                  setSelectedMeasure={setSelectedMeasure}
                  selectedVechile={selectedVechile}
                  setSelectedVechile={setSelectedVechile}
                  setActiveTab={setActiveTab}
                />
              ) : value === 2 ? (
                <Logic
                  handleReset={handleReset}
                  stateGroupBy={stateGroupBy}
                  setStateGroupBy={setStateGroupBy}
                  setActiveTab={setActiveTab}
                />
              ) : (
                <Target
                  handleReset={handleReset}
                  stateSelectedMeasure={stateSelectedMeasure}
                  setSelectedMeasure={setSelectedMeasure}
                  setActiveTab={setActiveTab}
                />
              )}
            </Box>
          </Box>
        </Box>
      </Wrapper>
    </div>
  );
}

export default What;
