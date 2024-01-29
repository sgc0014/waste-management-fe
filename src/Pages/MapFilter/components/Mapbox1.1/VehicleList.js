import { Search } from "@mui/icons-material";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import {
  Box,
  Checkbox,
  FormControlLabel,
  FormGroup,
  InputAdornment,
  TextField,
  Divider,
} from "@mui/material";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import { StyledCheckbox } from "../../../../Components/StyledCheckbox";
import {
  filterStart,
  onFetchContainerStart,
  onFetchVehicleStart,
  setAllFilter,
} from "../../../../Redux/Action/mapAction";
import containerSvg from "../../../../assets/images/container.svg";
import onlineContainer from "../../../../assets/images/onlineContainer.svg";

import { translate } from "@/helpers/common";
import offlineContainer from "../../../../assets/images/offlineContainer.svg";
import offlineLift from "../../../../assets/images/offlineLift.svg";
import offlineVehicle from "../../../../assets/images/offlineVehicle.svg";
import onlineLift from "../../../../assets/images/onlineLift.svg";
import onlineVehicle from "../../../../assets/images/onlineVehicle.svg";
import wasteCollect from "../../../../assets/images/wasteCollect.svg";
import wasteTruck from "../../../../assets/images/wasteTruck.svg";
import FilterCalendar from "./FilterCalendar";
import FilterDestinations from "./FilterDestination";
import { IOSSwitch } from "@/Components/StyledSwitch";

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&:before": {
    display: "none",
  },
  backgroundColor: "transparent",
  border: "none",
  boxShadow: "none",
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem" }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor: "transparent",
  flexDirection: "row-reverse",
  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
    transform: "rotate(90deg)",
  },
  // '& .MuiAccordionSummary-content': {
  //   marginLeft: theme.spacing(1),
  // },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  background: "transparent",
  boxShadow: "none",
}));

export default function VehicleList({
  newVechiles,
  setNewVechiles,
  setVechilesList,
  vechilesList,
  containersList,
  setContainersList,
  setContainersMarkerList,
  setZoom,
  setContainersLiftsList,
  containersLiftsList,
  containersMarkerList,
}) {
  console.log("newVechiles", newVechiles);
  const { selectedVechile, vechiles, plate_event, searchValue, searchType } =
    useSelector((state) => state.mapReducer);

  const dispatch = useDispatch();

  const [expanded, setExpanded] = React.useState(null);
  const [type, setType] = React.useState("All");

  const handleChange = (panel) => (event, newExpanded) => {
    //block checkbox from triggering expand value
    if (event?.target?.checked === undefined) {
      setExpanded(newExpanded ? panel : false);
    }
  };
  const handleShowAll = (showAll) => {
    if (showAll) {
      dispatch(
        setAllFilter({
          selectedVechile: [],
        })
      );
      dispatch(filterStart());
    } else {
      dispatch(
        setAllFilter({
          selectedVechile: vechiles,
        })
      );
      dispatch(filterStart());
    }
  };

  const handleHideAll = (e) => {
    const updatedList = vechilesList.map((vechile) => {
      return { ...vechile, show: false };
    });
    setVechilesList(updatedList);
  };
  const handleShowAllContainer = (showAll) => {
    const updatedList = containersLiftsList.map((vechile) => {
      return { ...vechile, show: true };
    });
    const updatedList1 = containersMarkerList.map((vechile) => {
      if (
        containersLiftsList.find(
          (el) => el?.CONTAINER_ID === vechile?.CONTAINER_ID
        )
      ) {
        return { ...vechile, show: true };
      }
      return { ...vechile };
    });
    setContainersList(updatedList1);
    setContainersMarkerList(updatedList1);
    setContainersLiftsList(updatedList);
  };

  const handleHideAllContainer = (e) => {
    const updatedList = containersLiftsList.map((vechile) => {
      return { ...vechile, show: false };
    });
    const updatedList1 = containersMarkerList.map((vechile) => {
      if (
        containersLiftsList.find(
          (el) => el?.CONTAINER_ID === vechile?.CONTAINER_ID
        )
      ) {
        return { ...vechile, show: false };
      }
      return { ...vechile };
    });
    setContainersList(updatedList1);
    setContainersMarkerList(updatedList1);
    setContainersLiftsList(updatedList);
  };

  const handleShowHide = (show, name, type = "vehicle") => {
    if (type === "vehicle") {
      const updatedList = vechilesList.map((vechile) => {
        if (vechile?.name === name) {
          return { ...vechile, show: !vechile?.show };
        }
        return vechile;
      });
      setVechilesList(updatedList);
    } else {
      const updatedList = containersLiftsList.map((vechile) => {
        if (vechile?.name === name) {
          return { ...vechile, show: !vechile.show };
        }
        return vechile;
      });
      const updatedList1 = containersMarkerList.map((vechile) => {
        if (
          containersLiftsList.find(
            (el) => el?.CONTAINER_ID === vechile?.CONTAINER_ID
          ) &&
          vechile?.name === name
        ) {
          return { ...vechile, show: !vechile.show };
        }
        return { ...vechile };
      });
      setContainersList(updatedList1);
      setContainersMarkerList(updatedList1);
      setContainersLiftsList(updatedList);
    }
  };

  const handleShowHideList = (show, name) => {
    const updatedList = newVechiles.map((vechile) => {
      if (vechile?.name === name) {
        return { ...vechile, show: !vechile?.show };
      }
      return vechile;
    });
    if (show) {
      setNewVechiles(updatedList);
    } else {
      setNewVechiles(updatedList);
    }
    // dispatch(filterStart())
  };

  const handleShowAllList = (showAllList) => {
    const updatedList = newVechiles.map((vechile) => {
      return { ...vechile, show: true };
    });
    setNewVechiles(updatedList);
  };

  const handleHideAllList = (hideAllList) => {
    const updatedList = newVechiles.map((vechile) => {
      return { ...vechile, show: false };
    });
    setNewVechiles(updatedList);
  };

  const handleChangeContainerType = (newType) => {
    dispatch(setAllFilter({ searchType: newType }));

    dispatch(onFetchContainerStart(searchValue, 1, undefined, newType));
  };
  const handleChangeVehicleType = (newType) => {
    dispatch(onFetchVehicleStart(searchValue, 0, undefined, newType));
  };

  const filteredVehicles = vechilesList.filter((el) =>
    newVechiles?.map((data) => data?.licence_plate).includes(el?.PLATE_ID)
  );

  console.log("filteredVehicles", filteredVehicles, newVechiles, vechilesList);

  return (
    <div>
      <FilterDestinations setZoom={setZoom} />
      <Divider />

      <Box
        p={"18px 0"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-around"}
      >
        <FilterCalendar setZoom={setZoom} />
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
          width={"100%"}
          gap={"26px"}
        >
          <FormGroup>
            <FormControlLabel
              style={{
                marginRight: "7px",
                flexDirection: "column",
                gap: "3px",
              }}
              control={
                <IOSSwitch
                  checked={type === "Online"}
                  onChange={(e) => {
                    if (type === "Online") {
                      setType("Offline");
                      handleChangeVehicleType("Offline");
                    } else {
                      setType("Online");

                      handleChangeVehicleType("Online");
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
                  {searchType === "Online"
                    ? translate("Online")
                    : translate("Offline")}
                </Typography>
              }
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              style={{
                marginRight: "7px",
                flexDirection: "column",
                gap: "3px",
              }}
              control={
                <IOSSwitch
                  checked={type === "All"}
                  onChange={(e) => {
                    setType("All");

                    handleChangeVehicleType("All");
                  }}
                />
              }
              label={
                <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
                  {translate("All")}
                </Typography>
              }
            />
          </FormGroup>
        </Box>
      </Box>
      <Divider />

      <VehicleCollapse
        handleChangeType={handleChangeVehicleType}
        listType={"vehicle"}
        name={translate("Waste Truck")}
        data={newVechiles}
        onShowAll={handleShowAllList}
        onHideAll={handleHideAllList}
        expandedValue={"panel1"}
        expanded={expanded}
        handleChange={handleChange}
        handleShowHide={handleShowHideList}
        selectedVechile={selectedVechile}
        Icon={<img src={wasteTruck} />}
      />

      <VehicleCollapse
        noFilter={true}
        listType={"lift"}
        handleChangeType={handleChangeVehicleType}
        name={translate("Waste Collection")}
        data={vechilesList}
        onShowAll={handleShowAll}
        onHideAll={handleHideAll}
        expandedValue={"panel2"}
        expanded={expanded}
        handleChange={handleChange}
        handleShowHide={handleShowHide}
        selectedVechile={selectedVechile}
        Icon={<img src={wasteCollect} />}
      />

      <VehicleCollapse
        filterType={searchType}
        listType={"container"}
        handleChangeType={handleChangeContainerType}
        name={"Collected Containers"}
        data={containersLiftsList}
        onShowAll={handleShowAllContainer}
        onHideAll={handleHideAllContainer}
        expandedValue={"panel3"}
        expanded={expanded}
        handleChange={handleChange}
        handleShowHide={(show, name) => handleShowHide(show, name, "container")}
        selectedVechile={selectedVechile}
        Icon={<img src={containerSvg} alt={"img"} />}
      />
    </div>
  );
}

export const VehicleCollapse = ({
  filterType,
  listType = "vehicle",
  name,
  expanded,
  expandedValue,
  handleChange,
  data,
  onShowAll,
  onHideAll,
  selectedVechile,
  handleShowHide,
  Icon,
  handleChangeType,
  noFilter = false,
}) => {
  const dispatch = useDispatch();
  const [showAll, setShowAll] = React.useState(true);
  const [hideAll, setHideAll] = React.useState(false);
  const [type, setType] = React.useState("All");
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    const isAllShow = data.find((el) => !el.show) ? false : true;
    const isAllHide = data.find((el) => el.show) ? false : true;

    if (!isAllShow && showAll) {
      setShowAll(false);
    }

    if (!isAllHide && hideAll) {
      setHideAll(false);
    }
    if (isAllHide && !hideAll && !isAllShow) {
      setHideAll(true);
    }
  }, [data]);

  const handleShowAll = (e) => {
    if (!showAll) {
      setShowAll(true);
      setHideAll(false);
      onShowAll && onShowAll(!showAll);
    } else {
      handleHideAll();
    }
  };
  const handleHideAll = (e) => {
    if (!hideAll) {
      setHideAll(true);
      setShowAll(false);
      onHideAll && onHideAll(!hideAll);
    } else {
      handleShowAll();
    }
  };

  const isOnline = (data) =>
    data && (data?.is_online || data?.status === "online");

  const filteredData = data.filter((el) =>
    !!search.length
      ? el?.deviceName?.toLowerCase()?.includes(search?.toLowerCase()) ||
        el?.name?.toLowerCase()?.includes(search?.toLowerCase())
      : true
  );

  return (
    <Accordion
      expanded={expanded === expandedValue}
      onChange={handleChange(expandedValue)}
    >
      <AccordionSummary aria-controls="panel1d-content" id="panel1d-header">
        <Box
          pl={"5px"}
          gap={"10px"}
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            width={"146px"}
          >
            {Icon}
            <Typography fontSize={"small"}>
              {translate(name) ?? translate("Vehicle")} {`(${data.length})`}
            </Typography>
          </Box>

          <FormGroup>
            <FormControlLabel
              sx={{ flexDirection: "row-reverse", marginLeft: "auto" }}
              control={
                <Checkbox
                  color={"success"}
                  checked={showAll}
                  onChange={handleShowAll}
                />
              }
              label={
                <Typography
                  fontWeight={400}
                  variant="subtitle2"
                  fontSize={"small"}
                >
                  {translate("Show")}
                </Typography>
              }
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              sx={{ flexDirection: "row-reverse", marginLeft: "auto" }}
              control={
                <Checkbox
                  color={"success"}
                  checked={hideAll}
                  onChange={handleHideAll}
                />
              }
              label={
                <Typography
                  fontWeight={400}
                  variant="subtitle2"
                  fontSize={"small"}
                >
                  {translate("Hide")}
                </Typography>
              }
            />
          </FormGroup>
        </Box>
      </AccordionSummary>

      <AccordionDetails>
        <Box
          display={"flex"}
          alignItems={!noFilter ? "center" : "left"}
          justifyContent={"flex-start"}
        >
          <TextField
            sx={{
              maxWidth: "160px",
              mr: "10px",
            }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            variant="outlined"
            placeholder={translate("Search")}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
              style: {
                height: "35px",
                borderRadius: "6px",
              },
            }}
          />
          {!noFilter && (
            <FormGroup>
              <FormControlLabel
                control={
                  <StyledCheckbox
                    checked={filterType ? filterType === "All" : type === "All"}
                    onChange={() => {
                      handleChangeType && handleChangeType("All");
                      !filterType && setType("All");
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{ opacity: true ? 1 : "0.4", fontSize: "12px" }}
                  >
                    {translate("ALL")}
                  </Typography>
                }
              />
            </FormGroup>
          )}
          {!noFilter && (
            <FormGroup>
              <FormControlLabel
                control={
                  <StyledCheckbox
                    checked={
                      filterType ? filterType === "Online" : type === "Online"
                    }
                    onChange={() => {
                      handleChangeType && handleChangeType("Online");

                      !filterType && setType("Online");
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{ opacity: false ? 1 : "0.4", fontSize: "12px" }}
                  >
                    {translate("ONLINE")}
                  </Typography>
                }
              />
            </FormGroup>
          )}
          {!noFilter && (
            <FormGroup>
              <FormControlLabel
                control={
                  <StyledCheckbox
                    color={"success"}
                    checked={
                      filterType ? filterType === "Offline" : type === "Offline"
                    }
                    onChange={() => {
                      handleChangeType && handleChangeType("Offline");

                      !filterType && setType("Offline");
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{ opacity: false ? 1 : "0.4", fontSize: "12px" }}
                  >
                    {translate("OFFLINE")}
                  </Typography>
                }
              />
            </FormGroup>
          )}
        </Box>
        <Box maxHeight={"400px"} sx={{ overflowX: "auto" }}>
          {data &&
            filteredData?.map((data) => (
              <VehicleShow
                listType={listType}
                dispatch={dispatch}
                selectedVechile={selectedVechile}
                handleShowHide={handleShowHide}
                data={data}
                showAll={showAll}
                hideAll={hideAll}
                filterType={filterType}
              />
            ))}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};
export const VehicleShow = ({
  data,
  handleShowHide: handleShowHideAll,
  listType,
  filterType,
}) => {
  const name = data?.name ?? "";
  const [show, setShow] = React.useState(true);

  React.useEffect(() => {
    setShow(data?.show);
  }, [data]);

  const handleShowHide = () => {
    setShow(!show);
    handleShowHideAll(show, name);
  };

  const isOnline =
    listType === "vehicle"
      ? data?.online || data?.status === "online"
      : data?.status === "online" || data?.is_online;
  const logo =
    listType === "vehicle"
      ? isOnline
        ? onlineVehicle
        : offlineVehicle
      : listType === "container"
      ? filterType === "Online"
        ? onlineContainer
        : data?.CONTAINER_ONLINE === 1
        ? onlineContainer
        : offlineContainer
      : isOnline
      ? onlineLift
      : offlineLift;

  return (
    <Box
      pl={"20px"}
      gap={"10px"}
      display={"flex"}
      justifyContent={"space-between"}
      alignItems={"center"}
    >
      <Box display={"flex"} alignItems={"center"} gap={"10px"}>
        <img src={logo} alt="logo-img" />
        <Typography fontSize={"small"}>{translate(name) ?? ""}</Typography>
        {/* <Typography color={'grey.main'} fontSize={'small'} >{(isOnline ? 'ONLINE' : 'OFFLINE') ?? 'OFFLINE'}</Typography> */}
      </Box>
      <FormGroup>
        <FormControlLabel
          sx={{ flexDirection: "row-reverse" }}
          control={
            <StyledCheckbox
              color={"success"}
              checked={show}
              onChange={handleShowHide}
            />
          }
          label={
            <Typography sx={{ opacity: show ? 1 : "0.4" }} fontSize={"small"}>
              {translate("Show")}
            </Typography>
          }
        />
      </FormGroup>
      <FormGroup>
        <FormControlLabel
          sx={{ flexDirection: "row-reverse" }}
          control={
            <StyledCheckbox
              color={"success"}
              checked={!show}
              onChange={handleShowHide}
            />
          }
          label={
            <Typography sx={{ opacity: !show ? 1 : "0.4" }} fontSize={"small"}>
              {translate("Hide")}
            </Typography>
          }
        />
      </FormGroup>
    </Box>
  );
};
