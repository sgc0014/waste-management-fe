import { CalendarMonth, DateRange, Search } from "@mui/icons-material";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import {
  Box,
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
import Expand from "./components/Expand";
import { useTranslation } from "react-i18next";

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

function VehicleList({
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
  expanded,
  setExpanded,
  wasteTruckShowAll,
  wasteTruckHideAll,
  wasteCollectShowAll,
  wasteCollectHideAll,
  containerLiftShowAll,
  containerLiftHideAll,
}) {
  console.log("newVechiles", newVechiles);
  const {t:translate} = useTranslation()

  const { selectedVechile, vechiles, searchValue, searchType } = useSelector(
    (state) => state.mapReducer
  );

  const dispatch = useDispatch();

  const [type, setType] = React.useState("All");
  console.log("expanded", expanded);

  const handleChange = (panel) => {
    if (expanded?.includes(panel)) {
      console.log("expanded already");

      if (panel.includes("1")) {
        wasteTruckHideAll();
      } else if (panel.includes("2")) {
        wasteCollectHideAll();
      } else {
        containerLiftHideAll();
      }
      setExpanded((prev) => prev.filter((el) => el !== panel));
      return;
    }
    if (panel.includes("1")) {
      wasteTruckShowAll();
    } else if (panel.includes("2")) {
      wasteCollectShowAll();
    } else {
      containerLiftShowAll();
    }

    console.log("expanded new");

    setExpanded((prev) => [...prev, panel]);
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

  const {
    selectedDate: { dateFrom, dateTo }
  } = useSelector((state) => state.mapReducer);

  return (
    <div>
      <FilterDestinations setZoom={setZoom} />

      <Expand
    defaultValue={true}

        ExpandView={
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
                          handleChangeContainerType("Offline");
                        } else {
                          setType("Online");

                          handleChangeContainerType("Online");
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
        }
        CollapseView={
          <Box display={"flex"} alignItems={"center"} gap={"4px"}>
            <DateRange />
            <Typography sx={{ color: (theme) => theme.palette.grey1.main }}>
            {dateTo ? dateTo :translate("Select Date")}
           

            </Typography>
          </Box>
        }
      />
      <Box
        mt={"8px"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        mb={'14px'}
      >
        <ParentSwitch
          type={expanded}
          handleChange={() => handleChange("panel1")}
          count={newVechiles.length}
          firstTitle={"Waste Truck"}
          active={"panel1"}
          img={wasteTruck}
        />
        <ParentSwitch
          type={expanded}
          handleChange={() => handleChange("panel2")}
          count={vechilesList.length}
          firstTitle={"Waste Collection"}
          active={"panel2"}
          img={wasteCollect}
        />
        <ParentSwitch
          type={expanded}
          handleChange={() => handleChange("panel3")}
          count={containersLiftsList.length}
          firstTitle={"Collected Containers" }
          active={"panel3"}
          img={containerSvg}
        />
      </Box>
      <Divider />

      <Box>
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
        {console.log("newVechiles", newVechiles, "vechilesList", vechilesList)}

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
          handleShowHide={(show, name) =>
            handleShowHide(show, name, "container")
          }
          selectedVechile={selectedVechile}
          Icon={<img src={containerSvg} alt={"img"} />}
        />
      </Box>
    </div>
  );
}
export default React.memo(VehicleList);

const VehicleCollapse = ({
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
  const {t:translate} = useTranslation()

  return (
    
    expanded.includes(expandedValue) && (
      <Box mt={"16px"} paddingBottom={"7px"}>
        <Box>
          <Box pl={"5px"} gap={"54px"} display={"flex"} alignItems={"center"}>
            <Box display={"flex"} gap={"10px"} alignItems={"center"}>
              <Typography style={{width:'144px',textAlign:'left'}} fontSize={"small"}>
                {translate(name) ?? translate("Vehicle")} {`(${data.length})`}
              </Typography>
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
                 <FormGroup>
          <FormControlLabel
            sx={{ flexDirection: "row-reverse" }}
            control={
              <StyledCheckbox
                color={"success"}
                checked={showAll}
                onChange={handleShowAll}
              />
            }
            label={
              <Typography sx={{ opacity: showAll ? 1 : "0.4" }} fontSize={"small"}>
                {translate("Show All")}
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
                checked={hideAll}
                onChange={handleHideAll}
              />
            }
            label={
              <Typography
                sx={{ opacity: hideAll ? 1 : "0.4" }}
                fontSize={"small"}
              >
                {translate("Hide All")}
              </Typography>
            }
          />
        </FormGroup>
            </Box>
          </Box>
        </Box>

        <Box maxHeight={"400px"} pb={"20px"} sx={{ overflowX: "auto" }}>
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
        <Divider />
      </Box>
    )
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
      const {t:translate} = useTranslation()

  return (
    <Box
      pl={"4px"}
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
      <Box display={"flex"} alignItems={"center"} gap={"10px"}>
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
              <Typography
                sx={{ opacity: !show ? 1 : "0.4" }}
                fontSize={"small"}
              >
                {translate("Hide")}
              </Typography>
            }
          />
        </FormGroup>
      </Box>
    </Box>
  );
};
function ParentSwitch({
  type,
  handleChange,
  active,
  count,
  firstTitle,
  secondTitle,
  img,
}) {
  const {t:translate} = useTranslation()

  return (
    <Box
      p={"14px 16px"}
      display={"inline-flex"}
      alignItems={"center"}
      justifyContent={"space-between"}
      sx={{ background: "#F5F8FA" }}
      borderRadius={"6px"}
      height={'76px'}
    >
      <FormGroup>
        <FormControlLabel
          style={{
            marginRight: "7px",
            gap: "3px",
          }}
          control={
            <IOSSwitch
              disableColor="#A1A5B7"
              checked={type.includes(active)}
              onChange={(e) => {
                console.log("expanded checked start");
                handleChange();
              }}
            />
          }
          label={
            <Box
              display="inline-flex"
              alignItems={"center"}
              textAlign={"center"}
              gap={"10px"}
            >
              <Box display="inline-flex" flexDirection={"column"}>
                <img src={img} alt="waste" />
                <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
                  {count}
                </Typography>
              </Box>
              <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
                {translate(firstTitle)}
              </Typography>
            </Box>
          }
        />
      </FormGroup>
    </Box>
  );
}
