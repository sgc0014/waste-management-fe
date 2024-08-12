
import {
  Box,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import offlineDump from "../../../../assets/images/offlineDump.svg";
import onlineDump from "../../../../assets/images/onlineDump.svg";
import FilterCalendar from "./FilterCalendar";
import FilterHeader from "./FilterHeader";
import TruckDetail from "@/Components/TruckDetail";
import {
  onFetchTruckWeighDetailtList,
  setAllFilter,
} from "@/Redux/Action/mapAction";
import { useTranslation } from "react-i18next";

function VehicleRoute({ truckWeightList, setZoom }) {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const [openDialog, setOpenDialog] = React.useState(false);
  const { selectedTruckWeight } = useSelector((state) => state.mapReducer);

  const isOnline = (data) => !!data?.latitude;

  const handleClickWorkplan = (data) => {
    setOpenDialog(selectedTruckWeight);

    dispatch(
      setAllFilter({
        selectedTruckWeight: data,
      })
    );
    dispatch(onFetchTruckWeighDetailtList());
  };

  const {
    selectedVechile,
    vechiles,
    selectedDate: { dateFrom },
  } = useSelector((state) => state.mapReducer);

  return (
    <Box>
      <Box p={"15px"}>
        <TruckDetail
          openDialog={openDialog}
          setOpenDialog={setOpenDialog}
          noBtn={true}
        />

        <Box display={"flex"} alignItems={"center"}></Box>
        <FilterHeader setZoom={setZoom} />

        <Box
          p={"18px 0"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"flex-start"}
        >
          <Box
            p={"18px 0"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"flex-start"}
          >
            <FilterCalendar setZoom={setZoom} />
          </Box>
          {/* <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} checked={checked2}
              onChange={() => setchecked2(!checked2)}

            />} label={
              <Box display={'flex'} alignItems={'center'} gap={'7px'}>
                <img src={route} alt={'route'} />
                <Typography sx={{ color: 'grey4.main', opacity: !checked2 ? 0.4 : 1 }} fontSize={'13px'}>Route</Typography>

              </Box>

            } />
          </FormGroup> */}
        </Box>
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
                  {translate("Update time")}
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {truckWeightList &&
              truckWeightList.map((data) => (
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
                    {data?.TRUCK_UPDATE_TIME ?? "-"}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Box>
      <Divider />
    </Box>
  );
}

export default React.memo(VehicleRoute)

