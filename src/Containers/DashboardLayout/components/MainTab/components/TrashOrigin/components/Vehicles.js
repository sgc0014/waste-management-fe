
import {
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Search,
} from "@mui/icons-material";
import {
  Box,
  Chip,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { styled } from "@mui/system";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? theme.palette.primary.main : "#fff",
  color: active ? "#fff" : "#7E8299",
  border: active
    ? `1px solid ${theme.palette.primary.main}`
    : `1px solid black`,
  height: "36px",
  minWidth: "86px",
  "&&:hover": {
    background: active ? theme.palette.primary.main : "#fff",
  },
  "&&:focus": {
    background: active ? theme.palette.primary.main : "#fff",
  },
}));
const StyledChip1 = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? theme.palette.success1.main : "#fff",
  color: active ? "#fff" : "#7E8299",
  border: active
    ? `1px solid ${theme.palette.success1.main}`
    : `1px solid black`,
  height: "36px",
  minWidth: "86px",
  "&&:hover": {
    background: active ? theme.palette.success1.main : "#fff",
  },
  "&&:focus": {
    background: active ? theme.palette.success1.main : "#fff",
  },
}));
const Typography1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600,
}));
const Typography3 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "36px",
}));
function Vehicles({
  selectedZone,
  selectedVechile,
  setSelectedVechile,
  stateDashboardType,
  handleFilter,
  selectedVechileType,
  setSelectedVechileType,
}) {
  const sliderRef = useRef();
  const {t:translate} = useTranslation()

  const { inputVechiles, input4Vechiles,input2Vechiles ,truckWeightVechiles} = useSelector(
    (state) => state.filterReducer
  );
  const { allVehicleType } = useSelector((state) => state.fleetTypeReducer);

  const { Vehicles } = useSelector((state) => state.fleetReducer);

  const [active, setActive] = useState("plate");
  const [options, setOptions] = useState([]);
  const [activeData, setActiveData] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setOptions([
      {
        name:
          translate("Licence Plate") +
          `(${
            selectedVechile.length === 0
              ? stateDashboardType === "truck"
                ? input2Vechiles.length
                : stateDashboardType === "input4"
                ? input4Vechiles.length
                : stateDashboardType === "input3"
                ? inputVechiles.length
                : truckWeightVechiles.length
              : selectedVechile.length
          })`,
        value: "plate",
        options:
          stateDashboardType === "truck"
            ? input2Vechiles
            : stateDashboardType === "input4"
            ? input4Vechiles
            : stateDashboardType === "input3"
            ? inputVechiles
            : truckWeightVechiles,
        selected: selectedVechile,
        setSelected: setSelectedVechile,
      },
      {
        name: translate("Truck Type"),
        value: "type",

        options: allVehicleType?.results,
        selected: selectedVechileType,
        setSelected: setSelectedVechileType,
      },
    ]);
  }, [selectedVechile, stateDashboardType, selectedVechileType]);

  useEffect(() => {
    setActiveData(options.find((el) => el?.value === active));
  }, [active, options]);
  console.log("activeData", activeData);

  const scrollToLeft = () => {
    const sliderElement = sliderRef.current;

    if (sliderElement) {
      sliderElement.scrollTo({
        left: sliderElement.scrollLeft + 100,
        behavior: "smooth",
      });
    }
  };

  const scrollToRight = () => {
    const sliderElement = sliderRef.current;

    if (sliderElement) {
      sliderElement.scrollTo({
        left: sliderElement.scrollLeft - 100,
        behavior: "smooth",
      });
    }
  };

  function customSort(a, b) {
    const labelA = a?.vehicle_name ?? a?.name ?? a;
    const isSelectedA = activeData.selected.includes(labelA);

    // Check if 'a' is in the selected array

    // Check if 'b' is in the selected array

    const labelB = b?.vehicle_name ?? b?.name ?? b;
    const isSelectedB = activeData.selected.includes(labelB);

    // If both are selected or both are not selected, do a regular sort
    if (isSelectedA === isSelectedB) {
      return 0;
    }

    // If 'a' is selected and 'b' is not, move 'a' to the top
    return isSelectedA ? -1 : 1;
  }

  // Sort the filtered data using the custom sort function
  let sortedValue = activeData ? activeData?.options.sort(customSort) : [];

  return (
    <Box>
      <Box margin={"12px 0"}>
        <Typography1>{translate("Select Vehicles")}</Typography1>
      </Box>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        gap={"10px"}
        mb={"15px"}
      >
        <Box
          display="flex"
          alignItems="center"
          gap={"5px"}
          maxWidth={"100%"}
          overflow="auto"
          paddingBottom={"21px"}
          margin={"12px 0"}
        >
          {options.map((d) => (
            <StyledChip
              label={d?.name}
              active={active === d?.value}
              onClick={() => {
                setActive(d?.value);
              }}
            />
          ))}
        </Box>
        <TextField
          sx={{ maxWidth: "160px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            style: {
              height: "33px",
            },
          }}
          placeholder={translate("Search")}
        />
      </Box>
      <Box position={"relative"}>
        <Box position={"absolute"} left={"1px"} top={"0"}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToRight}>
            <KeyboardArrowLeft />
          </IconButton>
          {/* )} */}
        </Box>
        <Box position={"absolute"} right={"1px"} top={"0"}>
          {/* {isScrollable && ( */}
          <IconButton onClick={scrollToLeft}>
            <KeyboardArrowRight />
          </IconButton>
          {/* )} */}
        </Box>
        <Box
          display={"flex"}
          alignItems={"center"}
          gap={"8px"}
          overflow={"auto"}
          maxWidth={"820px"}
          ref={sliderRef}
          margin={"0 38px"}
          pb={"30px"}
        >
          {activeData &&
            sortedValue &&
            sortedValue
              .filter(
                (el) =>
                  el?.vehicle_name
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) ??
                  el?.name?.toLowerCase().includes(search.toLowerCase()) ??
                  el?.toLowerCase().includes(search.toLowerCase())
              )
              .map((item) => {
                let setSelected = activeData.setSelected;
                const label = item?.vehicle_name ?? item?.name ?? item;
                let selected = activeData.selected.includes(label);

                return (
                  <StyledChip1
                    label={label}
                    active={selected}
                    onClick={() => {
                      if (selected) {
                        setSelected(
                          activeData.selected.filter((name) => name !== label)
                        );
                      } else {
                        setSelected([...activeData.selected, label]);
                      }
                      // handleFilter(false)
                    }}
                  />
                );
              })}
        </Box>
      </Box>
    </Box>
  );
}

export default Vehicles;
