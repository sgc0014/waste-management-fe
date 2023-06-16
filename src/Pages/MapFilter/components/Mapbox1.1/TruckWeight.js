import {
  Box,
  Checkbox,
  Divider,
  FormControlLabel,
  FormGroup,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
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
import { filterStart, setAllFilter } from "../../../../Redux/Action/mapAction";
import onlineDump from "../../../../assets/images/onlineDump.svg";
import offlineDump from "../../../../assets/images/offlineDump.svg";
import FilterHeader from "./FilterHeader";
import Detail from "@/Components/TruckWeightDialog";
import { translate } from "@/helpers/common";

function VehicleRoute({ setTruckWeightList, truckWeightList, setZoom }) {
  const dispatch = useDispatch();
  const [openDialog, setOpenDialog] = React.useState(false);

  const isOnline = (data) => !!data?.latitude;

  const handleClickWorkplan = (data) => {
    setOpenDialog(data);
  };

  const {
    selectedVechile,
    vechiles,
    selectedDate: { dateFrom },
  } = useSelector((state) => state.mapReducer);

  return (
    <Box>
      <Box p={"15px"}>
        <Detail
          openDialog={openDialog}
          setOpenDialog={setOpenDialog}
          noBtn={true}
        />

        <Typography fontSize={"13px"}>{translate("Truck Weight")}</Typography>
        <Box display={"flex"} alignItems={"center"}></Box>
        <FilterHeader setZoom={setZoom} />

        <Box
          p={"18px 0"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"flex-start"}
        >
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <DatePicker
              label={translate("Select date")}
              value={dateFrom}
              onChange={(newValue) => {
                dispatch(
                  setAllFilter({
                    selectedDate: {
                      name: "2023",
                      dateFrom: moment(newValue).format("YYYY-MM-DD"),
                      dateTo: moment(newValue).format("YYYY-MM-DD"),
                    },
                  })
                );
                dispatch(filterStart());
              }}
              renderInput={(params) => <TextField {...params} />}
              disableFuture
            />
          </LocalizationProvider>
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
              <TableCell sortDirection={"asc"}>
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Truck Weight ID")}
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Name")}{" "}
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Net")}
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Gross")}
                </Typography>
              </TableCell>
              <TableCell align="left">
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
                  <TableCell key={data?.SENSOR_WEIGHT_ID}>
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
                  <TableCell>{data?.NAME ?? ""}</TableCell>
                  <TableCell>{data?.WEIGHT_DATA_NET ?? ""}</TableCell>
                  <TableCell>{data?.WEIGHT_DATA_GROSS ?? ""}</TableCell>
                  <TableCell>{data?.TRUCK_UPDATE_TIME ?? "-"}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Box>
      <Divider />
    </Box>
  );
}

export default VehicleRoute;
