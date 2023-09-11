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

import { StyledTab, StyledTabs } from "../../../../../../Components/CustomTabs";
import charger from "../../../../../../assets/images/charger.svg";
import styles from "../../../../layout.module.css";
import ClassesComponent from "./components/Classes";
import MeasuresComponent from "./components/Measures";
import SourceComponent from "./components/Source";
import Wrapper from "../Wrapper";
import { translate } from "../../../../../../helpers/common";
import { useDispatch } from "react-redux";
import { onFetchContainerStartInteractive } from "@/Redux/Action/interactiveMapAction";
import { filterDestinationStart, setAllFilter } from "@/Redux/Action/mapAction";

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
  handleFilter,
  selectedVechile,
  setSelectedVechile,
  stateDashboardType,
  setStateDashboardType,
  stateSelectedContainer,
  setSelectedContainer,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
  stateSelectedPickup,
  setSelectedPickup,
  stateVehicleGroup,
  setStateVehicleGroup,
  stateContainerGroup,
  setStateContainerGroup,
  stateContainerSite,
  setStateContainerSite,
  stateContainerMonitoring,
  setStateContainerMonitoring,
}) {
  const anchorRef = React.useRef(null);

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const dispatch = useDispatch();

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
              <Typography color="black">{translate("What")}</Typography>
              <IconButton
                onClick={() => {
                  dispatch(
                    setAllFilter({
                      searchValue: "Israel",
                      searchMode: "country",
                      searchPolygon: null,
                      searchType: "All",
                      containerPageData: false,
                      selectedTruckWeightDetail: [],
                    })
                  );
                  dispatch(filterDestinationStart());

                }}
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
                <Typography1 color="black">{translate("Select")}</Typography1>
                {activeTab !== "what" ? (
                  <Typography1 color="black">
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
                  onClick={() => {
                    handleFilter();

                    dispatch(onFetchContainerStartInteractive());



                  }}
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
          <StyledTabs value={value} onChange={handleChange} whereSection={true}>
            <StyledTab whereSection={true} label={translate("Source")} />

            <StyledTab whereSection={true} label={translate("Classes")} />
            <StyledTab whereSection={true} label={translate("Measures")} />
          </StyledTabs>

          <Box pt={"30px"}>
            {value === 0 ? (
              <SourceComponent
                handleReset={handleReset}
                stateSelectedMeasure={stateSelectedMeasure}
                setSelectedMeasure={setSelectedMeasure}
                selectedVechile={selectedVechile}
                setSelectedVechile={setSelectedVechile}
                stateDashboardType={stateDashboardType}
                setStateDashboardType={setStateDashboardType}
                stateSelectedContainer={stateSelectedContainer}
                setSelectedContainer={setSelectedContainer}
                stateVehicleGroup={stateVehicleGroup}
                setStateVehicleGroup={setStateVehicleGroup}
                stateContainerGroup={stateContainerGroup}
                setStateContainerGroup={setStateContainerGroup}
                stateContainerMonitoring={stateContainerMonitoring}
                setStateContainerMonitoring={setStateContainerMonitoring}
                stateContainerSite={stateContainerSite}
                setStateContainerSite={setStateContainerSite}
              />
            ) : value === 1 ? (
              <ClassesComponent
                handleReset={handleReset}
                stateSelectedMeasure={stateSelectedMeasure}
                setSelectedMeasure={setSelectedMeasure}
                stateDashboardType={stateDashboardType}
                stateSelectedContainerMeasures={stateSelectedContainerMeasures}
                setStateSelectedContainerMeasures={
                  setStateSelectedContainerMeasures
                }
              />
            ) : (
              value === 2 && (
                <MeasuresComponent
                  handleReset={handleReset}
                  stateGroupBy={stateGroupBy}
                  setStateGroupBy={setStateGroupBy}
                  setStateDashboardType={setStateDashboardType}
                  stateDashboardType={stateDashboardType}
                />
              )
            )}
          </Box>
        </Box>
      </Wrapper>
    </div>
  );
}

export default What;
