import { Typography as MuiTypography, Paper, styled } from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React from "react";
import { CheckIsItAccessible, inWords } from "../../../../../../Helper";
import { translate } from "../../../../../../helpers/common";
import styles from "../../../../layout.module.css";
import Wrapper from "../Wrapper";
import DestinationFilter from "./components/DestinationFilter";
import { toast } from "react-toastify";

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
const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "36px",
}));
const Typography5 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "11px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: "#B5B5C3",
}));
const Typography6 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "11px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: "#717171",
}));
const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "18.75px",
}));
function Where({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  setExpand,
  handleReset,
  selectedCity,
  selectedZone,
  selectedVechile,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion,
  setSelectedCity,
  setSelectedZone,
  setSelectedVechile,
  selectedLocation,
  setSelectedLocation,
  enableEdit,
  handleFilter,
  visited,
}) {
  const anchorRef = React.useRef(null);

  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              if (CheckIsItAccessible("add", "workplan")) {
                toggleExpand();
                setTimeout(() => {
                  setActiveTab("where");
                }, 200);
              } else {
                toast.error(
                  "You do not have permission to create the workplan"
                );
              }
            }}
            position={"relative"}
            sx={{}}
            className={styles.box}
          >
            <Typography color="black">{translate("Where")}</Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab("where");
            }}
            position={"relative"}
            className={clsx(styles.normalBox, {
              [styles.active]: activeTab === "where",
            })}
          >
            <Typography1 color="black">{translate("Where")}</Typography1>
            {activeTab === "where" ? (
              <Typography2 color="black">
                ({selectedCity.length}) {translate("City")}, (
                {selectedZone.length}) {translate("Zone")}, (
                {selectedLocation.length}){translate("Location")}
              </Typography2>
            ) : (
              <Typography1 color="black">
                {translate("Search Destination")}
              </Typography1>
            )}
          </Box>
        )}

        <Wrapper
          placement={localStorage.getItem('language') === 'he' ? 'bottom-end' : 'bottom-start'}

          expand={expand}
          activeTab={activeTab}
          anchorRef={anchorRef}
          activeValue={"where"}
          style={{
            transform: "translate(0px, 3px)",
          }}
        >
          <Box
            component={Paper}
            p={"22px 24px"}
            sx={{
              borderRadius: "30px",
             
            }}
            boxShadow={"0px 4px 6px rgba(0, 0, 0, 0.08)"}
            width={"80vw"}
            maxWidth={"1220px"}
            height={"470px"}
            dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}

          >
            <DestinationFilter
              selectedCity={selectedCity}
              selectedZone={selectedZone}
              selectedVechile={selectedVechile}
              setSelectedCity={setSelectedCity}
              setSelectedZone={setSelectedZone}
              setSelectedVechile={setSelectedVechile}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              stateSelectedRegion={stateSelectedRegion}
              setSelectedRegion={setSelectedRegion}
              stateSelectedSite={stateSelectedSite}
              setSelectedSite={setSelectedSite}
              setActiveTab={setActiveTab}
              enableEdit={enableEdit}
              handleFilter={handleFilter}
              setExpand={setExpand}
            />
            {/* <Box textAlign={'end'}>
                  <Button endIcon={<ArrowForwardIosIcon sx={{ fill: '#000' }} />}>
                    <Typography5 sx={{ color: '#717171', fontSize: '14px' }} textTransform={'none'}  >Select City, Zone, Vehicle</Typography5>
                  </Button>
                </Box> */}
            {/* <ResetButton handleReset={handleReset} /> */}
          </Box>
        </Wrapper>
      </Box>
    </div>
  );
}

export default Where;
