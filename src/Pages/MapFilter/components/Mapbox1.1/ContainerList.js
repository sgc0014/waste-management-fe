import CustomCheckbox from "@/Components/CustomCheckbox";
import { Close, FilterAlt, Search } from "@mui/icons-material";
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
import FilterHeader from "./FilterHeader";
import FilterCalendar from "./FilterCalendar";
import CustomSwitch from "@/Pages/Reports/components/CustomSwitch";
import { translate } from "@/helpers/common";
import { StyledCheckbox } from "@/Components/StyledCheckbox";

export default function VehicleList({ setZoom }) {
  const {
    container: { total, containerlist: containersList, },
    searchContainer: search,
    searchType,
    containerPageData,
  } = useSelector((state) => state.mapReducer);
  console.log('search', search)
  const dispatch = useDispatch();

  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1);

  const [headCells, setHeadCells] = React.useState([
    {
      id: "CONTAINER_NAME",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Container Name"),
      visible: true,
      sortKey: "CONTAINER_NAME",
    },
    {
      id: "CONTAINER_ID",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("CONTAINER_ID"),
      visible: true,
      sortKey: "CONTAINER_ID",
    },
    {
      id: "container_type",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("TYPE"),
      visible: true,
      sortKey: "container_type",
    },
    {
      id: "Fulless",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Fulless"),
      visible: true,
      sortKey: "Fulless",
    },
    {
      id: "Last_serviced_time",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Last Collected"),
      visible: true,
      sortKey: "Last_serviced_time",
    },
    {
      id: "ADDRESS",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("ADDRESS"),
      visible: true,
      sortKey: "ADDRESS",
    },
    {
      id: "SENSOR_ID",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("SENSOR_ID"),
      visible: true,
      sortKey: "SENSOR_ID",
    },
    {
      id: "sim_id",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Sim_ID"),
      visible: true,
      sortKey: "sim_id",
    },

    {
      id: "CITY",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("CITY"),
      visible: true,
      sortKey: "CITY",
    },
    {
      id: "ZONE",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("ZONE"),
      visible: true,
      sortKey: "ZONE",
    },
    {
      id: "REGION",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("REGION"),
      visible: true,
      sortKey: "REGION",
    },
    {
      id: "SITE",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("SITE"),
      visible: true,
      sortKey: "SITE",
    },
    {
      id: "LOCATION",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("LOCATION"),
      visible: true,
      sortKey: "LOCATION",
    },
    {
      id: "DESCRIPTION",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("DESCRIPTION"),
      visible: true,
      sortKey: "DESCRIPTION",
    },
    // {
    //   id: "location",
    //   numeric: false,
    //   disablePadding: true,
    //   sortable: true,
    //   label: translate("Location"),
    //   visible: true,
    //   sortKey: "location",
    // },
    // {
    //   id: 'empty_alarm',
    //   numeric: false,
    //   disablePadding: true,
    //   sortable: true,
    //   label: translate("Empty_alarm"),
    //   visible: true,
    //   sortKey: 'empty_alarm'
    // },
    // {
    //   id: 'full_alarm',
    //   numeric: false,
    //   disablePadding: true,
    //   sortable: true,
    //   label: translate("Full_alarm"),
    //   visible: true,
    //   sortKey: 'full_alarm'
    // },
    {
      id: "CUSTOMER_NAME",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Customer"),
      visible: true,
      sortKey: "CUSTOMER_NAME",
    },
    // {
    //   id: "LAST_COLLECTION",
    //   numeric: false,
    //   disablePadding: true,
    //   sortable: true,
    //   label: translate("LAST_COLLECTION"),
    //   visible: true,
    //   sortKey: "LAST_COLLECTION",
    // },
    // {
    //   id: "status",
    //   numeric: false,
    //   disablePadding: true,
    //   sortable: true,
    //   label: translate("status"),
    //   visible: true,
    //   sortKey: "status",
    // },
    {
      id: "UPDATED_AT",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("LAST_UPDATE"),
      visible: true,
      sortKey: "UPDATED_AT",
    },
  ]);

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
    }, 1000)

    return () => clearTimeout(delayDebounceFn)
  }, [search])

  const setSearch = (word) => {
    dispatch(setAllFilter({ searchContainer: word, containerHeadCells: headCells.filter(el => el?.visible) }))
  }




  return (
    <div>
      <Box p={"10px"} mb={"10px"}>
        <Typography fontSize={"14px"}>
          {translate("Containers List")} {`(${total})`}
        </Typography>
      </Box>
      <Divider />

      <FilterHeader setZoom={setZoom} handleFilter={handleFilter} />
      <Box
        p={"18px 0"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"flex-start"}
      >
        <FilterCalendar setZoom={setZoom} />

      </Box>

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
}) => {
  const dispatch = useDispatch();
  const [openDialog, setOpenDialog] = React.useState(false);
  const [pageEvents, setPageEvents] = React.useState(false);

  const handlePagination = (e, value) => {
    console.log("value", value);
    dispatch(onFetchContainerStart(city, value, 10, type));
  };

  const filteredData = data
  const handleClickContainer = (data) => {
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

  const open = Boolean(anchorEl);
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
              borderRadius: "7px",
            },
          }}
        />
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-around"}
        >
          <FormGroup>
            <FormControlLabel
              style={{ marginRight: "7px" }}
              control={
                <CustomCheckbox
                  checked={type === "All"}
                  onChange={() => {
                    handleChangeType("All");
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
          <FormGroup>
            <FormControlLabel
              style={{ marginRight: "7px" }}
              control={
                <CustomCheckbox
                  checked={type === "Online"}
                  onChange={() => {
                    handleChangeType("Online");
                  }}
                />
              }
              label={
                <Box display={"flex"} gap={"2px"} alignItems={"center"}>
                  <img src={onlineContainer} alt="logo-img" />
                  <Typography
                    sx={{ opacity: false ? 1 : "0.4", fontSize: "10px" }}
                  >
                    {translate("ONLINE")}
                  </Typography>
                </Box>
              }
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              style={{ marginRight: "7px" }}
              control={
                <CustomCheckbox
                  color={"success"}
                  checked={type === "Offline"}
                  onChange={() => {
                    handleChangeType("Offline");
                  }}
                />
              }
              label={
                <Box display={"flex"} gap={"2px"} alignItems={"center"}>
                  <img src={offlineContainer} alt="logo-img" />
                  <Typography
                    sx={{ opacity: false ? 1 : "0.4", fontSize: "10px" }}
                  >
                    {translate("OFFLINE")}
                  </Typography>
                </Box>
              }
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              style={{ marginRight: "7px" }}
              control={
                <CustomCheckbox
                  checked={type === "collected"}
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
                    {translate("Collected")}{" "}
                  </Typography>
                </Box>
              }
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              style={{ marginRight: "7px" }}
              control={
                <CustomCheckbox
                  color={"success"}
                  checked={type === "notCollected"}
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
                    {translate("Not Collected")}{" "}
                  </Typography>
                </Box>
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
        {/* {type !== "All" && (
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-around"}
          >
            <FormGroup>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography
                  sx={{ opacity: false ? 1 : "0.4", fontSize: "10px" }}
                >
                  {"All data"}
                </Typography>

                <CustomSwitch
                  checked={pageData}
                  onChange={() => {
                    dispatch(setAllFilter({ containerPageData: !pageData }));
                    dispatch(
                      onFetchContainerStart(city, page, (page - 1) * 10, type)
                    );
                  }}
                  inputProps={{ "aria-label": "ant design" }}
                />
                <Typography
                  sx={{ opacity: false ? 1 : "0.4", fontSize: "10px" }}
                >
                  {"Page data"}
                </Typography>
              </Stack>
            </FormGroup>
          </Box>
        )} */}
      </Box>
      <div className="filter-box">
        <Button
          type="button"
          className="btn btn-filter btn"
          onClick={handleClick}
          style={{ width: '64px' }}
        >
          <FilterAlt />

        </Button>
      </div>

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
      <Box maxHeight={"50vh"} sx={{ overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              {headCells?.filter((el) => el?.visible).map((head) => (
                <TableCell sortDirection={"asc"}>
                  <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                    {head?.label}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>

            {filteredData &&
              filteredData?.map((data) => (
                <TableRow hover onClick={() => handleClickContainer(data)}>
                  {headCells.filter((el) => el?.visible)
                    .map(head => (
                      head?.id === 'UPDATED_AT' ?
                        <TableCell>
                          {moment(data?.UPDATED_AT).format("LT ddd, MMM DD") ??
                            "-"}
                        </TableCell>
                        :
                        head?.id === 'Last_serviced_time' ?
                          <TableCell>
                            {moment(data?.LAST_PICKUP_DATE).format("LT ddd, MMM DD") ??
                              "-"}
                          </TableCell>
                          :
                          head?.id === 'CUSTOMER_NAME' ?
                            <TableCell>
                              {data?.CUSTOMER_NAME ??
                                "-"}
                            </TableCell>
                            :
                            head?.id === 'Fulless' ?
                              <TableCell>
                                {Math.round(data?.ACTUAL_VOLUME) ?? "-"}%
                              </TableCell>
                              :
                              head?.id === 'address' ?
                                <TableCell>{data?.CONTAINER_ADDRESS ?? "-"}</TableCell>
                                :
                                head?.id === 'container_type' ?
                                  <TableCell>{data?.CONTAINER_TYPE ?? "-"}</TableCell>
                                  :
                                  head?.id === 'container_id' ?
                                    <TableCell key={data?.container_id}>
                                      <Box display={"flex"} alignItems={"center"} gap={"10px"}>
                                        <img
                                          src={
                                            data?.is_online ? onlineContainer : offlineContainer
                                          }
                                          alt="logo-img"
                                        />
                                        <Typography fontSize={"small"}>
                                          {data[head?.id] ?? ""}
                                        </Typography>
                                      </Box>
                                    </TableCell>
                                    :
                                    <TableCell >
                                      <Box display={"flex"} alignItems={"center"} gap={"10px"}>
                                        {console.log("data", data, data[head?.id], data)}
                                        <Typography fontSize={"small"}>
                                          {data[head?.id] ?? "-"}
                                        </Typography>
                                      </Box>
                                    </TableCell>
                    ))}

                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Box>
      {(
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
      )}
    </Box>
  );
};
