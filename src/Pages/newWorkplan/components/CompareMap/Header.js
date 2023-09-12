import {
  Box,
  FormControlLabel,
  Grid,
  Radio,
  Tab,
  Tooltip,
  Typography,
} from "@mui/material";
import moment from "moment";

// import Test from '../../../../assets/images/Marker.png';
import { styled } from "@mui/system";
import { useState } from "react";
import { useSelector } from "react-redux";
import { translate } from "@/helpers/common";

function Header({
  selectedCity,
  selectedZone,
  selectedDate,
  selectedVechile,
  selectedMeasures,
  selectedWorkplan,
  routeMode,
  setRouteMode,
}) {
  const { driverList, vechileList } = useSelector(
    (state) => state.workplanReducer
  );
  const [selectedValue, setSelectedValue] = useState("Planned");

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
    setRouteMode(event.target.value)
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        margin: "1rem",
      }}
    >
      <Box>
        <Typography level="h2" fontSize="md" sx={{ mb: "0", pl: "8px" }}>
          {translate("Showing")}:
        </Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: "15px" }}>
        {selectedWorkplan?.cities && !!selectedWorkplan?.cities.length && <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Typography sx={{ fontSize: "13px", color: "#717171" }}>
            {translate("City")}
          </Typography>
          :
          <Typography sx={{ fontSize: "13px", color: "#B5B5C3" }}>
            {selectedWorkplan?.cities.map(el => el?.name).join(', ')}
          </Typography>
        </Box>}
        {selectedWorkplan?.cities && !!selectedWorkplan?.cities.length && "|"}
        {selectedWorkplan?.zones && !!selectedWorkplan?.zones.length && <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Typography sx={{ fontSize: "13px", color: "#717171" }}>
            {translate("Zones")}
          </Typography>
          :
          <Typography sx={{ fontSize: "13px", color: "#B5B5C3" }}>
            {selectedWorkplan?.zones.map(el => el?.name).join(', ')}
          </Typography>
        </Box>}
        {selectedWorkplan?.zones && !!selectedWorkplan?.zones.length && "|"}
        {selectedWorkplan?.sites && !!selectedWorkplan?.sites.length && <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Typography sx={{ fontSize: "13px", color: "#717171" }}>
            {translate("Sites")}
          </Typography>
          :
          <Typography sx={{ fontSize: "13px", color: "#B5B5C3" }}>
            {selectedWorkplan?.sites.map(el => el?.name).join(', ')}
          </Typography>
        </Box>}
        {selectedWorkplan?.sites && !!selectedWorkplan?.sites && "|"}
        {selectedWorkplan?.regions && !!selectedWorkplan?.regions.length && <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Typography sx={{ fontSize: "13px", color: "#717171" }}>
            {translate("Regions")}
          </Typography>
          :
          <Typography sx={{ fontSize: "13px", color: "#B5B5C3" }}>
            {selectedWorkplan?.regions.map(el => el?.name).join(', ')}
          </Typography>
        </Box>
        }
        {selectedWorkplan?.regions && !!selectedWorkplan?.regions.length && "|"}

        {selectedWorkplan?.last_executed && <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Typography sx={{ fontSize: "13px", color: "#717171" }}>
            {translate("When")}
          </Typography>
          :
          <Typography sx={{ fontSize: "13px", color: "#B5B5C3" }}>
            {selectedWorkplan?.last_executed ? moment(selectedWorkplan?.last_executed).format("YYYY-MM-DD") : '-'}
          </Typography>
        </Box>}
        {/* <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Typography sx={{ fontSize: "13px", color: "#717171" }}>
            {translate("Truck ID")}
          </Typography>
          :
          <Typography sx={{ fontSize: "13px", color: "#B5B5C3" }}>
            {""}
          </Typography>
        </Box> */}
      </Box>
      <Box sx={{ display: 'flex', gap: '1.5rem' }}>
        <FormControlLabel
          value="Planned"
          checked={selectedValue === "Planned"}
          onChange={handleChange}
          control={<Radio />}
          label={
            <Typography fontSize={"small"}>
              {translate("Planned Route")}
            </Typography>
          }
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        />
        <FormControlLabel
          value="Actual"
          checked={selectedValue === "Actual"}
          onChange={handleChange}
          control={<Radio />}
          label={
            <Typography fontSize={"small"}>
              {translate("Actual Route")}
            </Typography>
          }
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        />
        <FormControlLabel
          checked={selectedValue === "Both"}
          onChange={handleChange}
          value="Both"
          control={<Radio />}
          label={
            <Typography fontSize={"small"}>{translate("Both")}</Typography>
          }
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        />
      </Box>
    </Box>
  );
}

export default Header;
const StyledTab = styled(Tab, {
  shouldForwardProp: (prop) => prop !== "isFavorite",
})(({ theme }) => ({
  color: "#181c3270",
  padding: "12px 8px",
  "&.Mui-selected": {
    color: theme.palette.text.primary,
  },
}));

const autocompleteService = { current: null };
