import {
  Box,
  Checkbox,
  Divider,
  FormControlLabel,
  FormGroup,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import pin from "../../../../assets/images/pin.svg";
import route from "../../../../assets/images/route.svg";
import pinDrop from "../../../../assets/images/pin.svg";
import { AdapterMoment } from "../../../../Components/DatePickers/AdapterMoment";
import {
  filterStart,
  onFetchContainerStart,
  setAllFilter,
} from "../../../../Redux/Action/mapAction";
import FilterHeader from "./FilterHeader";
import FilterCalendar from "./FilterCalendar";
import CustomCheckbox from "@/Components/CustomCheckbox";

import offlineContainer from "../../../../assets/images/offlineContainer.svg";
import onlineContainer from "../../../../assets/images/onlineContainer.svg";
import { translate } from "@/helpers/common";

function VehicleRoute({
  containersList,
  setContainersList,
  setContainersMarkerList,
  containerPins,
  setShowContainerPins,
  setZoom,
}) {
  const dispatch = useDispatch();
  const [checked1, setchecked1] = useState(false);
  const [checked2, setchecked2] = useState(false);
  const [selectAll, setSelectAll] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [type, setType] = useState("");

  useEffect(() => {
    if (containersList) {
      setShowAll(
        containersList.find((el) => el?.show === false) ? false : true
      );
    } else {
      setShowAll(false);
    }
  }, [containersList]);

  const {
    selectedVechile,
    vechiles,
    searchType,
    selectedDate: { dateFrom },
  } = useSelector((state) => state.mapReducer);

  const handleChangeType = (newType) => {
    dispatch(
      setAllFilter({
        searchType: newType,

        containerPageData: true,
      })
    );

    dispatch(onFetchContainerStart(null, undefined, undefined, newType));
  };

  const handleShowAllContainer = (showAll) => {
    const updatedList = containersList.map((vechile) => {
      return { ...vechile, show: true };
    });
    setContainersList(updatedList);
    setContainersMarkerList(updatedList);
    setShowAll(true);
  };

  const handleHideAllContainer = (e) => {
    const updatedList = containersList.map((vechile) => {
      return { ...vechile, show: false };
    });
    setContainersList(updatedList);
    setContainersMarkerList(updatedList);

    setShowAll(false);
  };

  const handleShowHide = (show, name) => {
    const updatedList = containersList.map((vechile) => {
      if (vechile?.name === name) {
        return { ...vechile, show: !vechile.show };
      }
      return vechile;
    });
    setContainersList(updatedList);
    setContainersMarkerList(updatedList);

  };
  return (
    <Box>
      <Box p={"15px"}>
        <Typography fontSize={"13px"}>
          {translate("Container Route")}
        </Typography>
        <Box display={"flex"} alignItems={"center"}></Box>
        <FilterHeader setZoom={setZoom} />

        <Box
          p={"18px 0"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"flex-start"}
        >
          <FilterCalendar setZoom={setZoom} />
        </Box>
      </Box>
      <Divider />
      <Box p={"10px 25px"} sx={{ marginTop: "7px" }}>
        <Typography fontSize={"13px"}>
          {translate("Container Route Visualization")}
        </Typography>

        <Box
          p={"18px 0"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-around"}
        >
          <FormGroup>
            <FormControlLabel
              sx={{ flexDirection: "row-reverse" }}
              control={
                <Checkbox
                  size={"small"}
                  color={"success"}
                  checked={containerPins}
                  onChange={() => setShowContainerPins(!containerPins)}
                />
              }
              label={
                <Box display={"flex"} alignItems={"center"} gap={"7px"}>
                  <img src={pinDrop} alt={"route"} />
                  <Typography
                    sx={{ color: "grey4.main", opacity: !checked1 ? 0.4 : 1 }}
                    fontSize={"13px"}
                  >
                    {translate("Pins")}
                  </Typography>
                </Box>
              }
            />
          </FormGroup>

          <FormGroup>
            <FormControlLabel
              control={
                <CustomCheckbox
                  checked={searchType === "collected"}
                  onChange={() => {
                    handleChangeType("collected");
                  }}
                />
              }
              label={
                <Box display={"flex"} gap={"2px"} alignItems={"center"}>
                  <img src={onlineContainer} alt="logo-img" />
                  <Typography
                    sx={{ opacity: false ? 1 : "0.4", fontSize: "10px" }}
                  >
                    {translate("Collected")}
                  </Typography>
                </Box>
              }
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              control={
                <CustomCheckbox
                  color={"success"}
                  checked={searchType === "notCollected"}
                  onChange={() => {
                    handleChangeType("notCollected");
                  }}
                />
              }
              label={
                <Box display={"flex"} gap={"2px"} alignItems={"center"}>
                  <img src={offlineContainer} alt="logo-img" />
                  <Typography
                    sx={{ opacity: false ? 1 : "0.4", fontSize: "10px" }}
                  >
                    {translate("Not Collected")}
                  </Typography>
                </Box>
              }
            />
          </FormGroup>
        </Box>
      </Box>
      <Divider />
      <Box p={"20px 15px"}>
        <Grid container>
          <Grid container item xs={7}>
            <Box display={"inline-flex"} alignItems={"start"} gap={"5px"}>
              <FormGroup
                style={{ transform: "translateY(-8px) translateX(13px)" }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      size="small"
                      color={"success"}
                      checked={selectAll}
                      onChange={() => {
                        if (!showAll) {
                          handleShowAllContainer();
                        } else {
                          handleHideAllContainer();
                        }
                        setSelectAll((prev) => !prev);
                      }}
                    />
                  }
                />
              </FormGroup>
              <Typography fontSize={"13px"}>
                {translate("Container Route Duration")}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={2}>
            <Typography fontSize={"10px"} color={"grey.main"}>
              {translate("Total time Planned")}
            </Typography>
          </Grid>
          <Grid item xs={2}>
            <Typography fontSize={"10px"} color={"grey.main"}>
              {translate("Total time worked")}
            </Typography>
          </Grid>
          <Box pt={"10px"} maxHeight={"450px"} overflow={"auto"}>
            <Grid container spacing={1}>
              {containersList &&
                containersList?.map((data) => (
                  <>
                    <Grid item xs={7}>
                      <Box display={"flex"} flexDirection={"column"}>
                        <Box
                          display={"flex"}
                          alignItems={"center"}
                          gap={"10px"}
                        >
                          <FormGroup style={{ transform: "translateX(13px)" }}>
                            <FormControlLabel
                              control={
                                <Checkbox
                                  color="success"
                                  checked={data?.show}
                                  onChange={() => {
                                    // handleVehicleClick(data?.name ? null : data?.name)
                                    if (!data?.show) {
                                      handleShowHide(data?.show, data?.name);
                                    } else {
                                      handleHideAllContainer();
                                    }
                                  }}
                                />
                              }
                            />
                          </FormGroup>
                          <Typography fontSize={"small"}>
                            {data?.name}
                          </Typography>
                          <Typography color={"grey.main"} fontSize={"small"}>
                            {(data?.latitude
                              ? translate("ONLINE")
                              : translate("OFFLINE")) ?? translate("OFFLINE")}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                    <Grid item xs={2}>
                      <Typography fontSize={"small"}>08:56</Typography>
                    </Grid>
                    <Grid item xs={2}>
                      <Typography fontSize={"small"}>09:56</Typography>
                    </Grid>
                  </>
                ))}
            </Grid>
          </Box>
        </Grid>
      </Box>
    </Box>
  );
}

export default VehicleRoute;
