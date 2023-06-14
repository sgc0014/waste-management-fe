import {
  Button,
  Grow,
  IconButton,
  Typography as MuiTypography,
  Paper,
  Popper,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React, { useState } from "react";

import {
  StyledTab,
  StyledTabs,
} from "../../../../../../../Components/CustomTabs";
import charger from "../../../../../../../assets/images/charger.svg";
import styles from "../../../../../layout.module.css";
import ClassesComponent from "./components/Classes";
import MeasuresComponent from "./components/Measures";
import PowerComponent from "./components/Power";
import SourceComponent from "./components/Source";
import Wrapper from "../Wrapper";
import { useDispatch, useSelector } from "react-redux";
import { setWorkplanAllFilter } from "../../../../../../../Redux/Action/workplanAction";
import { setAllFilter } from "../../../../../../../Redux/Action/mapAction";
import { translate } from "@/helpers/common";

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
}) {
  const dispatch = useDispatch();

  const { type, showWorkplanRoute, selectedWorkplan } = useSelector(
    (state) => state.workplanReducer
  );
  const anchorRef = React.useRef(null);

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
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
  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();
              setTimeout(() => {
                setActiveTab("what");
              }, 200);
            }}
            position={"relative"}
            sx={{}}
            className={styles.whatBox}
          >
            <Box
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
            </Box>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab("what");
            }}
            position={"relative"}
            className={clsx(styles.normalBox2, {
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
                <Typography1 color="black">{translate("Select")} </Typography1>
                {activeTab !== "what" ? (
                  <Typography1 color="black">
                    {" "}
                    {translate("Measure")}
                  </Typography1>
                ) : (
                  <Typography2 color="black">{translate("Bins")}</Typography2>
                )}
              </Box>
              <Box>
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
              </Box>
            </Box>
          </Box>
        )}
      </Box>
      <Wrapper
        placement="bottom-end"
        expand={expand}
        activeTab={activeTab}
        anchorRef={anchorRef}
        activeValue={"what"}
      >
        <Box
          component={Paper}
          p={"20px"}
          style={{ borderRadius: "30px" }}
          width={"775px"}
          boxShadow={"0px 0px 20px 10px rgba(0, 0, 0, 0.05)"}
        >
          <StyledTabs value={value} onChange={handleChange} whatSection={true}>
            <StyledTab whatSection={true} label={translate("SOURCE")} />
            <StyledTab whatSection={true} label={translate("TARGET")} />
            {type === "container" && (
              <StyledTab whatSection={true} label={translate("THRESHOLD")} />
            )}
            {type === "container" && (
              <StyledTab whatSection={true} label={translate("LOGIC")} />
            )}
          </StyledTabs>
          <Box pt={"30px"}>
            {value === 0 ? (
              <SourceComponent
                handleReset={handleReset}
                stateSelectedMeasure={stateSelectedMeasure}
                setSelectedMeasure={setSelectedMeasure}
                selectedVechile={selectedVechile}
                setSelectedVechile={setSelectedVechile}
              />
            ) : value === 1 ? (
              <ClassesComponent
                handleReset={handleReset}
                stateSelectedMeasure={stateSelectedMeasure}
                setSelectedMeasure={setSelectedMeasure}
              />
            ) : value === 2 ? (
              <MeasuresComponent
                handleReset={handleReset}
                stateGroupBy={stateGroupBy}
                setStateGroupBy={setStateGroupBy}
              />
            ) : (
              <PowerComponent handleReset={handleReset} />
            )}
          </Box>
        </Box>
      </Wrapper>
    </div>
  );
}

export default What;
