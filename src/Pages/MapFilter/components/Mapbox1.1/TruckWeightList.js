import CustomCheckbox from "@/Components/CustomCheckbox";
import { Search } from "@mui/icons-material";
import {
  Box,
  FormControlLabel,
  FormGroup,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import Pagination from "@mui/material/Pagination";
import Typography from "@mui/material/Typography";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import Detail from "../../../../Components/TruckWeightDialog";
import TruckDetail from "../../../../Components/TruckDetail";
import {
  onFetchTruckWeighDetailtList,
  setAllFilter,
} from "../../../../Redux/Action/mapAction";
import onlineDump from "../../../../assets/images/onlineDump.svg";
import offlineDump from "../../../../assets/images/offlineDump.svg";
import dumpTruck from "../../../../assets/images/dumpTruck.svg";
import FilterHeader from "./FilterHeader";
import FilterCalendar from "./FilterCalendar";
import { translate } from "@/helpers/common";
import moment from "moment-timezone";

const OfflineTruck = () => {
  return (
    <Box
      width={"15px"}
      borderRadius={"4px"}
      height={"15px"}
      display={"flex"}
      alignItems={"center"}
      justifyContent={"center"}
      sx={{ background: "#EF0C1A" }}
    >
      <img src={dumpTruck} />
    </Box>
  );
};
const OnlineTruck = () => {
  return (
    <Box
      width={"15px"}
      borderRadius={"4px"}
      height={"15px"}
      display={"flex"}
      alignItems={"center"}
      justifyContent={"center"}
      sx={{ background: "#41C76D" }}
    >
      <img src={dumpTruck} />
    </Box>
  );
};
export default function TruckWeightList({
  setTruckWeightList,
  truckWeightList,
  setZoom,
}) {
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  const dispatch = useDispatch();

  const workplanType = [
    { value: "online", label: "ONLINE", color: "#41C76D" }, //workplan executed
    { value: "offline", label: "OFFLINE", color: "#EF0C1A" }, //workplan ended
  ];
  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");

  return (
    <div>
      <Box p={"10px"}></Box>
      <FilterHeader setZoom={setZoom} />
      <Box
        p={"18px 0"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"flex-start"}
      >
        <FilterCalendar setZoom={setZoom} />
      </Box>

      <TruckWeightListTable
        workplanType={workplanType}
        page={page}
        setPage={setPage}
        total={1}
        city={city}
        data={truckWeightList ? truckWeightList : []}
        type={""}
        search={""}
        setSearch={setSearch}
      />
    </div>
  );
}

const TruckWeightListTable = ({
  data,
  city,
  page,
  total,
  type,
  search,
  setSearch,
  workplanType,
}) => {
  const dispatch = useDispatch();
  const { selectedTruckWeight } = useSelector((state) => state.mapReducer);

  const [openDialog, setOpenDialog] = React.useState(false);
  const [searchWord, setSearchWord] = React.useState("");

  const isOnline = (data) => !!data?.latitude;

  const filteredData =
    data &&
    data.filter((el) =>
      !!search.length
        ? el?.deviceName?.toLowerCase()?.includes(search?.toLowerCase()) ||
          el?.name?.toLowerCase()?.includes(search?.toLowerCase())
        : true
    );
  const handleClickWorkplan = (data) => {
    setOpenDialog(selectedTruckWeight);

    dispatch(
      setAllFilter({
        selectedTruckWeight: data,
      })
    );
    dispatch(onFetchTruckWeighDetailtList());
  };

  const handleSearch = (value) => {
    // dispatch(setAllFilter({ workplanSearchValue: value }))

    // dispatch(onFetchWorkplanStart(city, page, 10, type, value))
    setSearchWord(value);
  };

  return (
    <Box>
      {/* <Detail openDialog={openDialog} setOpenDialog={setOpenDialog} noBtn={true} /> */}
      <TruckDetail
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        noBtn={true}
      />
      <Box display={"flex"} pt={"30px"}>
        <TextField
          sx={{
            maxWidth: "220px",
            mr: "10px",
          }}
          value={searchWord}
          onChange={(e) => handleSearch(e.target.value)}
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
        {/* <FormGroup>
          <FormControlLabel
            control={
              <CustomCheckbox
                checked={type === "All"}
                onChange={() => {
                  handleChangeType("All");
                }}
              />
            }
            label={
              <Typography sx={{ opacity: true ? 1 : "0.4", fontSize: "12px" }}>
                {translate("ALL")}
              </Typography>
            }
          />
        </FormGroup>  */}
        {/*<Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-around"}
        >
          {workplanType.map((data) => (
            <FormGroup>
              <FormControlLabel
                control={
                  <CustomCheckbox
                    checked={type === data?.value}
                    onChange={() => {
                      if (type === data?.value) {
                        handleChangeType("All");
                        return;
                      }
                      handleChangeType(data?.value);
                    }}
                  />
                }
                label={
                  <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                     <Typography sx={{ opacity: true ? 1 : '0.4', fontSize: '10px', color: data?.color }} >{data?.label}
                  </Typography>
                    <Box display={"flex"} alignItems={"center"} gap={"10px"}>
                      {data?.value === "online" ? (
                        <OnlineTruck />
                      ) : (
                        <OfflineTruck />
                      )}
                       <Typography fontSize={'small'} >{data?.label ?? ''}</Typography>
                      <Typography color={"grey.main"} fontSize={"small"}>
                        {(data?.value === "online"
                          ? translate("ONLINE")
                          : translate("OFFLINE")) ?? translate("OFFLINE")}
                      </Typography>
                    </Box>
                  </Box>
                }
              />
            </FormGroup>
          ))}
        </Box>*/}
      </Box>
      <Box maxHeight={"700px"} sx={{ overflowX: "auto", mt: "10px" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell
                align={
                  localStorage.getItem("language") === "he" ? "right" : "left"
                }
                sortDirection={"asc"}
              >
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Truck Weight ID")}
                </Typography>
              </TableCell>
              <TableCell
                align={
                  localStorage.getItem("language") === "he" ? "right" : "left"
                }
              >
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Name")}{" "}
                </Typography>
              </TableCell>
              <TableCell
                align={
                  localStorage.getItem("language") === "he" ? "right" : "left"
                }
              >
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Net")}
                </Typography>
              </TableCell>
              <TableCell
                align={
                  localStorage.getItem("language") === "he" ? "right" : "left"
                }
              >
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Gross")}
                </Typography>
              </TableCell>
              <TableCell
                align={
                  localStorage.getItem("language") === "he" ? "right" : "left"
                }
              >
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Update at")}
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData &&
              filteredData.map((data) => (
                <TableRow hover onClick={() => handleClickWorkplan(data)}>
                  <TableCell
                    align={
                      localStorage.getItem("language") === "he"
                        ? "right"
                        : "left"
                    }
                    key={data?.SENSOR_WEIGHT_ID}
                  >
                    <Box display={"flex"} alignItems={"center"} gap={"10px"}>
                      <img
                        src={isOnline(data) ? onlineDump : offlineDump}
                        alt="logo-img"
                      />
                      <Typography
                        sx={{ opacity: false ? 1 : "0.4", fontSize: "10px" }}
                      >
                        {data?.SENSOR_WEIGHT_ID ?? "-"}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell
                    align={
                      localStorage.getItem("language") === "he"
                        ? "right"
                        : "left"
                    }
                  >
                    {data?.NAME ?? ""}
                  </TableCell>
                  <TableCell
                    align={
                      localStorage.getItem("language") === "he"
                        ? "right"
                        : "left"
                    }
                  >
                    {data?.WEIGHT_DATA_NET ?? ""}
                  </TableCell>
                  <TableCell
                    align={
                      localStorage.getItem("language") === "he"
                        ? "right"
                        : "left"
                    }
                  >
                    {data?.WEIGHT_DATA_GROSS ?? ""}
                  </TableCell>
                  <TableCell
                    align={
                      localStorage.getItem("language") === "he"
                        ? "right"
                        : "left"
                    }
                  >
                    {moment
                      .utc(data?.TRUCK_UPDATE_TIME, "YYYY/MM/DD HH:mm:ss")
                      .tz("Israel")
                      .format("YYYY/MM/DD HH:mm:ss") ?? "-"}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
};
