
import {
  Box,
  Checkbox,
  Divider,
  FormControlLabel,
  FormGroup,
  Grid,
  Typography,
  TextField,
  InputAdornment,
} from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import pinDrop from "../../../../assets/images/pin.svg";
import routeImg from "../../../../assets/images/route.svg";
import FilterCalendar from "./FilterCalendar";
import FilterDestinations from "./FilterDestination";
import { IOSSwitch } from "@/Components/StyledSwitch";
import { DateRange, Search } from "@mui/icons-material";
import Expand from "./components/Expand";
import { useTranslation } from "react-i18next";

function VehicleRoute({
  vechilesList,
  singleVehicleMode,
  handleVehicleClick,
  pins,
  setShowPins,
  route,
  setShowRoute,
  setZoom,
}) {
  const {t:translate} = useTranslation()

  const [search, setSearch] = useState("");

  const { searchValue } = useSelector((state) => state.mapReducer);

  const filteredData = vechilesList.filter((el) =>
    !!search.length
      ? el?.deviceName?.toLowerCase()?.includes(search?.toLowerCase()) ||
        el?.name?.toLowerCase()?.includes(search?.toLowerCase())
      : true
  );

  const {
    selectedDate: { dateFrom, dateTo }
  } = useSelector((state) => state.mapReducer);

  return (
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
                    gap: "3px",
                  }}
                  control={
                    <IOSSwitch
                      checked={pins}
                      onChange={(e) => {
                        setShowPins(!pins);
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
                      <Box display="inline-flex" flexDirection={"column"}></Box>
                      <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
                        {translate("Pins")}
                      </Typography>
                    </Box>
                  }
                />
              </FormGroup>
              <FormGroup>
                <FormControlLabel
                  style={{
                    marginRight: "7px",
                    gap: "3px",
                  }}
                  control={
                    <IOSSwitch
                      checked={route}
                      onChange={() => setShowRoute(!route)}
                    />
                  }
                  label={
                    <Box
                      display="inline-flex"
                      alignItems={"center"}
                      textAlign={"center"}
                      gap={"10px"}
                    >
                      <Box display="inline-flex" flexDirection={"column"}></Box>
                      <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
                        {translate("Route")}
                      </Typography>
                    </Box>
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

      <Box p={"0px 15px 20px 15px"}>
        <Grid container>
          <Grid container item xs={12}>
            <Box display={"inline-flex"} alignItems={"start"} gap={"5px"}>
              {/* <FormGroup style={{ transform: 'translateY(-8px) translateX(13px)' }}>
                <FormControlLabel control={<Checkbox size='small' color={'success'} checked={selectAll} onChange={() => setSelectAll(prev => !prev)} />} />
              </FormGroup> */}
              <Box display={"flex"} gap={"10px"} alignItems={"center"}>
                <Typography fontSize={"13px"}>
                  {translate("Vehicle Route Duration")}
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
              </Box>
            </Box>
          </Grid>

          {/* <Grid item xs={3}>
            <Typography fontSize={'10px'} color={'grey.main'} >{translate('Total time Planned')}</Typography>

          </Grid>
          <Grid item xs={3}>
            <Typography fontSize={'10px'} color={'grey.main'} >{translate('Total time worked')}</Typography>

          </Grid> */}
          <Box pt={"10px"} maxHeight={"450px"} overflow={"auto"}>
            <Grid container spacing={1}>
              {filteredData &&
                filteredData?.map((data) => (
                  <>
                    <Grid item xs={12}>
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
                                  size={"small"}
                                  color={"success"}
                                  checked={singleVehicleMode === data?.name}
                                  onChange={() =>
                                    handleVehicleClick(
                                      singleVehicleMode === data?.name
                                        ? null
                                        : data?.name
                                    )
                                  }
                                />
                              }
                            />
                          </FormGroup>
                          <Typography fontSize={"small"}>
                            {data?.name}
                          </Typography>
                          <Typography color={"grey.main"} fontSize={"small"}>
                            {(data?.device_gps_data &&
                            data?.device_gps_data[0]?.latitude
                              ? translate("ONLINE")
                              : translate("OFFLINE")) ?? translate("OFFLINE")}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                    {/* <Grid item xs={3}>
                    <Typography fontSize={'small'} >08:56</Typography>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography fontSize={'small'} >09:56</Typography>
                  </Grid> */}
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
