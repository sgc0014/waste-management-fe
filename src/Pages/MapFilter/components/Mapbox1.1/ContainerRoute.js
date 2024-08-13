import {
  Box,
  Checkbox,
  Divider,
  FormControlLabel,
  FormGroup,
  Grid,
  TextField,
  Typography,
  Radio,
  Button,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  styled,
  Popover,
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
import FilterCalendar from "./FilterCalendar";
import CustomCheckbox from "@/Components/CustomCheckbox";

import offlineContainer from "../../../../assets/images/offlineContainer.svg";
import onlineContainer from "../../../../assets/images/onlineContainer.svg";
import FilterDestinations from "./FilterDestination";
import { IOSSwitch } from "@/Components/StyledSwitch";
import {
  DateRange,
  Done,
  Filter,
  FilterAlt,
  KeyboardArrowDown,
  KeyboardArrowRight,
  OpenInNew,
  Search,
} from "@mui/icons-material";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { isArray } from "lodash";
import Expand from "./components/Expand";
import { useTranslation } from "react-i18next";

const Typography5 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: "#B5B5C3",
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
function VehicleRoute({
  containersList,
  setContainersList,
  setContainersMarkerList,
  containerPins,
  setShowContainerPins,
  setZoom,
}) {
  const {t:translate} = useTranslation()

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

  const [search, setSearch] = useState("");

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const [headCells, setHeadCells] = useState([
    {
      id: "CONTAINER_ID",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Container Id"),
      visible: true,
      sortKey: "CONTAINER_ID",
    },
    {
      id: "PLANNED",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Total Time Planned"),
      visible: true,
      sortKey: "PLANNED",
    },
    {
      id: "WORKED",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Total Time Worked"),
      visible: true,
      sortKey: "WORKED",
    },
    {
      id: "action",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Total Time action"),
      visible: true,
      sortKey: "action",
    },
  ]);

  const handleSelect = () => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible: !isAllSelected ? false : true,
        };
      })
    );
  };
  const isAllSelected = headCells?.find((el) => !el?.visible);

  const hideHeader = (selected) => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible:
            head?.id === selected?.id ? !selected?.visible : head?.visible,
        };
      })
    );
  };

  const {
    selectedDate: {  dateTo }
  } = useSelector((state) => state.mapReducer);


  return (
    <Box>
      <Box>
        <Box display={"flex"} alignItems={"center"}></Box>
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
                        checked={searchType === "collected"}
                        onChange={(e) => {
                          if (searchType === "collected") {
                            handleChangeType("notCollected");
                          } else {
                            handleChangeType("collected");
                          }
                        }}
                      />
                    }
                    label={
                      <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
                        {searchType === "collected"
                          ? translate("Collected")
                          : translate("Uncollected")}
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
                        checked={searchType === "All"}
                        onChange={(e) => {
                          handleChangeType("All");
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
      </Box>
      <Box p={"10px 0"} sx={{ marginTop: "7px" }}>
        <Box display={"flex"} alignItems={"center"}>
          <Typography fontSize={"11px"} whiteSpace={"nowrap"}>
            {translate("Container Route Visualization")}
          </Typography>
        
        </Box>
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-around"}
        >
          <div className="filter-box">
            <Button
              type="button"
              className="btn btn-filter btn"
              onClick={handleClick}
              style={{ width: "100px" }}
              startIcon={<FilterAlt />}
            >
              <Typography fontSize={"14px"} textTransform={"none"}>
                {translate("Filter")}
              </Typography>
            </Button>
            <Popover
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
              sx={{zIndex:99999}}
            >
              <Box display={"flex"} flexDirection={"column"}>
                <Box
                  display={"flex"}
                  gap={"10px"}
                  alignItems={"center"}
                  p={"5px 19px 10px 0"}
                >
                  <Button onClick={handleSelect} fullWidth>
                    <Typography5>
                      {isAllSelected
                        ? translate("Select")
                        : translate("Deselect")}{" "}
                      {translate("all")}
                    </Typography5>
                  </Button>
                </Box>
                {headCells?.map((head) => (
                  <FormControlLabel
                    sx={{
                      flexDirection: "row-reverse",
                      marginRight: 0,
                      marginLeft: "0",
                      justifyContent: "space-between",
                    }}
                    control={
                      <StyledCheckbox
                        isActive={head?.visible}
                        checked={head?.visible}
                        onClick={() => hideHeader(head)}
                      />
                    }
                    label={<CheckboxLabel>{head?.label}</CheckboxLabel>}
                  />
                ))}
              </Box>
            </Popover>
          </div>
          <TextField
            sx={{
              mr: "10px",
              ml: "10px",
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
                height: "44px",
                borderRadius: "7px",
              },
            }}
          />
          <Box
            p={"18px 0"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
            width={"52%"}
            ml={"25px"}
          >
            <FormGroup>
              <FormControlLabel
                sx={{ flexDirection: "column" }}
                control={
                  <Radio
                    variant="plain"
                    size={"small"}
                    color={"primary"}
                    checked={containerPins}
                    onChange={() => setShowContainerPins(!containerPins)}
                  />
                }
                label={
                  <Box>
                    <Typography
                      sx={{ color: "grey3.main", padding: "1px" }}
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
                sx={{ flexDirection: "column" }}
                control={
                  <Radio
                    color="success"
                    size={"small"}
                    checked={searchType === "collected"}
                    onChange={() => {
                      handleChangeType("collected");
                    }}
                  />
                }
                label={
                  <Box>
                    <Typography
                      sx={{ color: "grey3.main", padding: "1px" }}
                      fontSize={"13px"}
                    >
                      {translate("Collected")}
                    </Typography>
                  </Box>
                }
              />
            </FormGroup>
            <FormGroup>
              <FormControlLabel
                sx={{ flexDirection: "column" }}
                control={
                  <Radio
                    color={"error"}
                    size={"small"}
                    checked={searchType === "notCollected"}
                    onChange={() => {
                      handleChangeType("notCollected");
                    }}
                  />
                }
                label={
                  <Box>
                    <Typography
                      sx={{ color: "grey3.main", padding: "1px" }}
                      fontSize={"13px"}
                    >
                      {translate("Uncollected")}
                    </Typography>
                  </Box>
                }
              />
            </FormGroup>
          </Box>
        </Box>
      </Box>

      <Box maxHeight={"calc(100vh - 518px)"} sx={{ overflowX: "auto" }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {headCells
                ?.filter((el) => el?.visible)
                .map((head) =>
                  head?.id === "action" ? (
                    <TableCell></TableCell>
                  ) : (
                    <TableCell sortDirection={"asc"}>
                      <Typography
                        whiteSpace={"nowrap"}
                        fontSize={"11px"}
                        sx={{ color: "#707070" }}
                      >
                        {head?.label}
                      </Typography>
                    </TableCell>
                  )
                )}
            </TableRow>
          </TableHead>
          <TableBody>
            {containersList &&
              containersList
                ?.filter((d) => d?.name.includes(search))
                .map((data) => (
                  <TableRow hover onClick={() => {}}>
                    {headCells
                      .filter((el) => el?.visible)
                      .map((head) =>
                        head?.id === "action" ? (
                          <TableCell>
                            <IconButton>
                              <OpenInNew
                                fontSize="small"
                                style={{
                                  opacity: data?.is_online ? "1" : "0.4",
                                }}
                              />
                            </IconButton>
                          </TableCell>
                        ) : head?.id === "PLANNED" ? (
                          <TableCell>
                            <Typography
                              style={{ opacity: data?.is_online ? "1" : "0.4" }}
                              fontSize={"small"}
                            >
                              8:56
                            </Typography>
                          </TableCell>
                        ) : head?.id === "WORKED" ? (
                          <TableCell>
                            <Typography
                              style={{ opacity: data?.is_online ? "1" : "0.4" }}
                              fontSize={"small"}
                            >
                              9:56
                            </Typography>
                          </TableCell>
                        ) : head?.id === "CONTAINER_ID" ? (
                          <TableCell key={data?.name}>
                            <Box
                              display={"flex"}
                              alignItems={"center"}
                              gap={"10px"}
                            >
                              <img
                                src={
                                  data?.is_online
                                    ? onlineContainer
                                    : offlineContainer
                                }
                                alt="logo-img"
                              />
                              <Typography
                                style={{
                                  opacity: data?.is_online ? "1" : "0.4",
                                }}
                                fontSize={"small"}
                              >
                                {data?.name ?? ""}
                              </Typography>
                            </Box>
                          </TableCell>
                        ) : (
                          <TableCell>
                            <Box
                              display={"flex"}
                              alignItems={"center"}
                              gap={"10px"}
                            >
                              {console.log("data", data, data[head?.id], data)}
                              <Typography fontSize={"small"}>
                                {data[head?.id] ?? "-"}
                              </Typography>
                            </Box>
                          </TableCell>
                        )
                      )}
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
}

export default VehicleRoute;
