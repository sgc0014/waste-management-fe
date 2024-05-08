import CustomCheckbox from "@/Components/CustomCheckbox";
import {
  Close,
  DateRange,
  Done,
  FilterAlt,
  KeyboardArrowDown,
  Search,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Divider,
  FormControlLabel,
  FormGroup,
  IconButton,
  InputAdornment,
  Pagination,
  Popover,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  styled,
  List,
  ListItemButton,
  TableSortLabel,
} from "@mui/material";
import Typography from "@mui/material/Typography";
import moment from "moment";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import Detail from "../../../../Components/ContainerDetail";
import {
  onFetchContainerStart,
  setAllFilter,
} from "../../../../Redux/Action/mapAction";
import offlineContainer from "../../../../assets/images/offlineContainer.svg";
import onlineContainer from "../../../../assets/images/onlineContainer.svg";
import FilterCalendar from "./FilterCalendar";
import CustomSwitch from "@/Pages/Reports/components/CustomSwitch";
import { translate } from "@/helpers/common";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { IOSSwitch } from "@/Components/StyledSwitch";
import FilterDestinations from "./FilterDestination";
import Expand from "./components/Expand";

export default function VehicleList({
  setZoom,
  containerSelectedFill,
  setContainerSelectedFill,
}) {
  const {
    container: { total, containerlist: containersList },
    searchContainer: search,
    searchType,
    containerPageData,
    containerHeadCells: headCells,
  } = useSelector((state) => state.mapReducer);
  console.log("search", search);
  const dispatch = useDispatch();

  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1);
  const setHeadCells = (newheadCells) => {
    dispatch(
      setAllFilter({
        containerHeadCells: newheadCells,
      })
    );
  };

  const handleFilter = (searchValue) => {
    dispatch(
      onFetchContainerStart(searchValue, page, (page - 1) * 10, searchType)
    );
  };

  React.useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      dispatch(
        onFetchContainerStart(undefined, page, (page - 1) * 10, searchType)
      );
      // Send Axios request here
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  const setSearch = (word) => {
    dispatch(setAllFilter({ searchContainer: word }));
  };

  const handleChangeType = (newType) => {
    console.log("newType", newType);
    dispatch(
      setAllFilter({
        searchType: newType,

        containerPageData: true,
      })
    );

    dispatch(onFetchContainerStart(city, page, (page - 1) * 10, newType));
  };
  return (
    <div>
      <FilterDestinations setZoom={setZoom} handleFilter={handleFilter} />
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
            ></Box>
          </Box>
        }
        CollapseView={
          <Box display={"flex"} alignItems={"center"} gap={"4px"}>
            <DateRange />
            <Typography sx={{ color: (theme) => theme.palette.grey1.main }}>
              {translate("Select Date")}
            </Typography>
          </Box>
        }
      />

      <VehicleCollapse
        pageData={containerPageData}
        page={page}
        setPage={setPage}
        city={city}
        data={containersList}
        total={total}
        type={searchType}
        search={search}
        setSearch={setSearch}
        headCells={headCells}
        setHeadCells={setHeadCells}
        setContainerSelectedFill={setContainerSelectedFill}
        containerSelectedFill={containerSelectedFill}
      />
    </div>
  );
}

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

export const VehicleCollapse = ({
  data,
  city,
  page,
  total,
  type,
  setType,
  search,
  setSearch,
  pageData,
  headCells,
  setHeadCells,
  setContainerSelectedFill,
  containerSelectedFill,
}) => {
  const dispatch = useDispatch();
  const [openDialog, setOpenDialog] = React.useState(false);
  const [pageEvents, setPageEvents] = React.useState(false);
  const [selectedFill, setSelectedFill] = React.useState(containerSelectedFill);

  const handlePagination = (e, value) => {
    console.log("value", value);
    dispatch(onFetchContainerStart(city, value, 10, type));
  };

  const filteredData = data;
  const handleClickContainer = (data) => {
    dispatch(
      setAllFilter({
        graphData: [],
      })
    );
    setOpenDialog(data);
  };

  const handleChangeType = (newType) => {
    console.log("newType", newType);
    dispatch(
      setAllFilter({
        searchType: newType,

        containerPageData: true,
      })
    );

    dispatch(onFetchContainerStart(city, page, (page - 1) * 10, newType));
  };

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

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const options = [
    { name: "Greater Than", value: ">" },
    { name: "Less Than", value: "<" },
    { name: "Is Equal To", value: "=" },
    { name: "In Between", value: "><" },
  ];
  const [containerValue, setContainerValue] = React.useState([null, null]);
  const [rangeValue, setRangeValue] = React.useState("");
  const [order, setOrder] = React.useState("asc");
  const [orderBy, setOrderBy] = React.useState("UPDATED_AT");

  const [anchorEl1, setAnchorEl2] = React.useState(null);

  const handleClick1 = (event) => {
    setAnchorEl2(event.currentTarget);
  };
  const handleClose1 = () => {
    setAnchorEl2(null);
  };

  const open = Boolean(anchorEl);
  const open1 = Boolean(anchorEl1);

  const createSortHandler = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
    dispatch(
      onFetchContainerStart(city, page, 10, type, search, orderBy, order)
    );
  };

  return (
    <Box>
      <Detail
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        noBtn={true}
      />
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-around"}
        pt={"30px"}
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
        </div>
        <TextField
          sx={{
            width: "534px",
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
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-around"}
          width={"100%"}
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
                  checked={type === "All"}
                  onChange={() => {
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
                      handleChangeType("Offline");
                    } else {
                      handleChangeType("Online");
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
                  {type === "Online"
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
                  checked={type === "collected"}
                  onChange={(e) => {
                    if (type === "collected") {
                      handleChangeType("notCollected");
                    } else {
                      handleChangeType("collected");
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
                  {type === "collected"
                    ? translate("Collected")
                    : translate("Uncollected")}
                </Typography>
              }
            />
          </FormGroup>
        </Box>
      </Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        pt={"10px"}
      >
        <div />
      </Box>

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
            padding:
              localStorage.getItem("language") === "he"
                ? "24px 24px 2px 2px"
                : "24px 2px 2px 19px",
            width: "209px",
            direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          },
        }}
        sx={{ zIndex: 99999 }}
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
                {isAllSelected ? translate("Select") : translate("Deselect")}{" "}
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
      <Box maxHeight={"calc(100vh - 520px)"} sx={{ overflowX: "auto" }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {headCells
                ?.filter((el) => el?.visible)
                .map((head) =>
                  head?.id === "ACTUAL_VOLUME" ? (
                    <TableCell
                      sortDirection={orderBy === head.id ? order : false}
                    >
                      <Box display={"flex"} alignItems={"center"} gap={"2px"}>
                      <TableSortLabel
                          active={orderBy === head.id}
                          direction={orderBy === head.id ? order : "asc"}
                          onClick={() => createSortHandler(head.id)}
                        >
                          <Typography
                            fontSize={"12px"}
                            sx={{ color: "#707070" }}
                          >
                            {head?.label}
                          </Typography>
                        </TableSortLabel>
                        
                        <Box>
                          <Box
                            width={"100%"}
                            justifyContent={"end"}
                            flex={1}
                            display={"flex"}
                            alignItems={"center"}
                            gap={"0"}
                            sx={{ padding: "3px 10px" }}
                          >
                            <IconButton
                              disableRipple={true}
                              onClick={handleClick1}
                              style={{ flex: 1 }}
                            >
                              <svg
                                width="12"
                                height="8"
                                viewBox="0 0 12 8"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M0 4.66667H8V3.33333H0M0 0V1.33333H12V0M0 8H4V6.66667H0V8Z"
                                  fill="black"
                                />
                              </svg>
                            </IconButton>
                          </Box>
                          <Popover
                            open={open1}
                            anchorEl={anchorEl1}
                            onClose={handleClose1}
                            anchorOrigin={{
                              vertical: "bottom",
                              horizontal: "left",
                            }}
                            disableScrollLock={true}
                            PaperProps={{
                              sx: {
                                boxShadow:
                                  "0px 0px 50px rgba(82, 63, 105, 0.15)",
                                borderRadius: "6px",
                                marginTop: "6px",
                                padding: "8px 4px 5px 4px",
                                width: "170px",
                                position: "relative",
                                zIndex: 99999,
                                direction:
                                  localStorage.getItem("language") === "he"
                                    ? "rtl"
                                    : "ltr",
                              },
                            }}
                            sx={{
                              zIndex: 99999,
                            }}
                          >
                            <AnchorPopOver
                              title={"Add"}
                              name={"Empty"}
                              selected={selectedFill}
                              options={["Empty", "Partial", "Full"]}
                              handleClickRemove={() => {
                                setSelectedFill("");
                              }}
                              handleClickOption={(data) => {
                                setSelectedFill(data);
                              }}
                            />
                            <Box p={"5px 0"}>
                              <Divider />
                            </Box>
                            <AnchorPopOver
                              title={"Add "}
                              name={"Greater than"}
                              selected={rangeValue?.name}
                              options={options}
                              nestedOptions={true}
                              handleClickRemove={(head) => {
                                setRangeValue("");
                              }}
                              handleClickOption={(data) => {
                                setRangeValue(data);
                              }}
                            />
                            <Box padding={"3px 10px"}>
                              <TextField
                                value={containerValue[0]}
                                onChange={(e) =>
                                  setContainerValue((prev) => [
                                    e.target.value,
                                    prev[1],
                                  ])
                                }
                                InputProps={{
                                  style: {
                                    borderRadius: "7px",
                                  },
                                }}
                                size="small"
                                placeholder={translate("60")}
                              />
                              {rangeValue?.name === "In Between" && (
                                <>
                                  <Typography fontSize={"12px"}>
                                    {translate("and")}
                                  </Typography>
                                  <TextField
                                    value={containerValue[1]}
                                    onChange={(e) =>
                                      setContainerValue((prev) => [
                                        prev[0],
                                        e.target.value,
                                      ])
                                    }
                                    InputProps={{
                                      style: {
                                        borderRadius: "7px",
                                        border: "1px solid #E9E9ED",
                                      },
                                    }}
                                    size="small"
                                    placeholder={translate("60")}
                                  />
                                </>
                              )}
                              <Box
                                display={"flex"}
                                gap={"10px"}
                                alignItems={"center"}
                                p={"10px 0 0 0"}
                              >
                                <Button
                                  fullWidth
                                  variant={"outlined"}
                                  color="primary"
                                  onClick={() => {
                                    handleClose1();
                                    setContainerSelectedFill(selectedFill);
                                    dispatch(
                                      setAllFilter({
                                        containerRangeSymbol: rangeValue
                                          ? rangeValue?.value
                                          : null,
                                        containerRangeValue: containerValue,
                                      })
                                    );
                                    dispatch(onFetchContainerStart());
                                  }}
                                  style={{ padding: "8px 0", marginTop: "5px" }}
                                >
                                  <Typography
                                    fontSize={"14px"}
                                    textTransform={"none"}
                                  >
                                    {translate("Apply")}
                                  </Typography>
                                </Button>
                              </Box>
                            </Box>
                          </Popover>
                        </Box>
                      </Box>
                    </TableCell>
                  ) : (
                    <TableCell
                      sortDirection={orderBy === head.id ? order : false}
                    >
                      {head?.sortable ? (
                        <TableSortLabel
                          active={orderBy === head.id}
                          direction={orderBy === head.id ? order : "asc"}
                          onClick={() => createSortHandler(head.id)}
                        >
                          <Typography
                            fontSize={"12px"}
                            sx={{ color: "#707070" }}
                          >
                            {head?.label}
                          </Typography>
                        </TableSortLabel>
                      ) : (
                        <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                          {head?.label}
                        </Typography>
                      )}
                    </TableCell>
                  )
                )}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData &&
              filteredData?.map((data) => (
                <TableRow hover onClick={() => handleClickContainer(data)}>
                  {headCells
                    .filter((el) => el?.visible)
                    .map((head) =>
                      head?.id === "UPDATED_AT" ? (
                        <TableCell>
                          {moment(data?.UPDATED_AT).format("LT ddd, MMM DD") ??
                            "-"}
                        </TableCell>
                      ) : head?.id === "LAST_PICKUP_DATE" ? (
                        <TableCell>
                          {moment(data?.LAST_PICKUP_DATE).format(
                            "LT ddd, MMM DD"
                          ) ?? "-"}
                        </TableCell>
                      ) : head?.id === "CUSTOMER_NAME" ? (
                        <TableCell>{data?.CUSTOMER_NAME ?? "-"}</TableCell>
                      ) : head?.id === "ACTUAL_VOLUME" ? (
                        <TableCell>
                          {Math.round(data?.ACTUAL_VOLUME) ?? "-"}%
                        </TableCell>
                      ) : head?.id === "address" ? (
                        <TableCell>{data?.CONTAINER_ADDRESS ?? "-"}</TableCell>
                      ) : head?.id === "CONTAINER_TYPE" ? (
                        <TableCell>{data?.CONTAINER_TYPE ?? "-"}</TableCell>
                      ) : head?.id === "container_id" ? (
                        <TableCell key={data?.container_id}>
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
                            <Typography fontSize={"small"}>
                              {data[head?.id] ?? ""}
                            </Typography>
                          </Box>
                        </TableCell>
                      ) : (
                        <TableCell
                        style={{
                          textAlign:
                            localStorage.getItem("language") === "he"
                              ? "right"
                              : "left",
                        }}>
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
      {
        <Box
          display={"flex"}
          justifyContent={"center"}
          p={"20px 0"}
          margin={"0 auto"}
        >
          <Pagination
            onChange={handlePagination}
            size={"small"}
            count={Math.ceil(total / 10)}
            variant="outlined"
            color="primary"
          />
        </Box>
      }
    </Box>
  );
};

const AnchorPopOver = ({
  options,
  selected,
  nestedOptions = false,
  singleSelect = false,
  previewMode = false,
  handleClickRemove,
  handleClickOption,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [selectedOptions, setSelectedOptions] = React.useState([]);
  React.useEffect(() => {
    if (selected) {
      setSelectedOptions(selected);
    }
  }, [selected]);

  const [search, setSearch] = React.useState("");

  return (
    <>
      <Box width={"100%"} sx={{ padding: "3px 10px" }}>
        <Box
          bgcolor={"grey2.main"}
          padding={"10px 3px"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          onClick={handleClick}
          borderRadius={"5px"}
        >
          <Box display={"flex"} pl={"4px"} alignItems={"center"} gap={"4px"}>
            <Typography
              fontSize={"12px"}
              sx={{
                color: (theme) =>
                  selected
                    ? theme.palette.success.main
                    : theme.palette.grey4.main,
              }}
            >
              {selected ? translate(selected) : translate("Select Measure")}
            </Typography>
            {selected ? <Done fontSize="small" color="success" /> : <></>}
          </Box>
          <KeyboardArrowDown />
        </Box>
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "13px 10px 8px 10px",

            width: "110px",
            direction:  localStorage.getItem("language") === "he"
            ? "rtl"
            : "ltr",
          },
        }}
        sx={{
          zIndex: 99999,
        }}
      >
        <List>
          {options.map((data) => (
            <ListItemButton
              onClick={() => {
                if (
                  nestedOptions ? selected === data?.name : selected === data
                ) {
                  handleClickRemove(data);
                } else {
                  handleClickOption(data);
                }
                handleClose();
              }}
              style={{ paddingLeft: "5px", paddingRight: "5px" }}
            >
              <Typography
                fontSize={"12px"}
                sx={{ color: (theme) => theme.palette.grey4.main }}
              >
                {nestedOptions ? translate(data?.name) : translate(data)}
              </Typography>
            </ListItemButton>
          ))}
        </List>
      </Popover>
    </>
  );
};
