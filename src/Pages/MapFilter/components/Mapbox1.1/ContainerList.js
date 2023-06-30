import CustomCheckbox from "@/Components/CustomCheckbox";
import { Close, Search } from "@mui/icons-material";
import {
  Box,
  Divider,
  FormControlLabel,
  FormGroup,
  IconButton,
  InputAdornment,
  Pagination,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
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

export default function VehicleList({ setZoom }) {
  const {
    container: { total, containerlist: containersList },
    searchType,
    containerPageData,
  } = useSelector((state) => state.mapReducer);

  const dispatch = useDispatch();

  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");

  const handleFilter = (searchValue) => {
    dispatch(
      onFetchContainerStart(searchValue, page, (page - 1) * 10, searchType)
    );
  };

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
      />
    </div>
  );
}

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
}) => {
  const dispatch = useDispatch();
  const [openDialog, setOpenDialog] = React.useState(false);
  const [pageEvents, setPageEvents] = React.useState(false);

  const handlePagination = (e, value) => {
    console.log("value", value);
    dispatch(onFetchContainerStart(city, value, 10, type));
  };

  const filteredData = data.filter((el) =>
    !!search.length
      ? el?.deviceName?.toLowerCase()?.includes(search?.toLowerCase()) ||
      el?.name?.toLowerCase()?.includes(search?.toLowerCase()) ||
      el?.container_id?.toLowerCase()?.includes(search?.toLowerCase()) ||
      el?.sensor_id?.toLowerCase()?.includes(search?.toLowerCase())
      : true
  );
  const handleClickContainer = (data) => {
    setOpenDialog(data);
  };

  const handleChangeType = (newType) => {
    console.log("newType", newType);
    dispatch(
      setAllFilter({
        searchType: newType,

        containerPageData: newType === "All" ? false : pageData,
      })
    );

    dispatch(onFetchContainerStart(city, page, (page - 1) * 10, newType));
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
                  checked={type === "online"}
                  onChange={() => {
                    handleChangeType("online");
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
                  checked={type === "offline"}
                  onChange={() => {
                    handleChangeType("offline");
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
        {type !== "All" && (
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
        )}
      </Box>
      <Box maxHeight={"70vh"} sx={{ overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sortDirection={"asc"}>
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Container Id")}
                </Typography>
              </TableCell>
              <TableCell sortDirection={"asc"}>
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Sensor Id")}
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Location")}
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Fulless")} Fulless
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Last serviced time")}
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData &&
              filteredData?.map((data) => (
                <TableRow hover onClick={() => handleClickContainer(data)}>
                  <TableCell key={data?.container_id}>
                    <Box display={"flex"} alignItems={"center"} gap={"10px"}>
                      <img
                        src={
                          data?.is_online ? onlineContainer : offlineContainer
                        }
                        alt="logo-img"
                      />
                      <Typography fontSize={"small"}>
                        {data?.container_id ?? ""}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell key={data?.sensor_id}>
                    <Box display={"flex"} alignItems={"center"} gap={"10px"}>
                      <img
                        src={
                          data?.is_online ? onlineContainer : offlineContainer
                        }
                        alt="logo-img"
                      />
                      <Typography fontSize={"small"}>
                        {data?.sensor_id ?? ""}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{data?.CONTAINER_ADDRESS ?? "-"}</TableCell>
                  <TableCell>
                    {Math.round(data?.ACTUAL_VOLUME) ?? "-"}%
                  </TableCell>
                  <TableCell>
                    {moment(data?.CREATED_AT_DATE).format("LT ddd, MMM DD") ??
                      "-"}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Box>
      {pageData && (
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
