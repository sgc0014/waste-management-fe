import { setFilter, setFilterControl } from "@/Redux/Action/filterAction";
import { CheckCircle, Close } from "@mui/icons-material";
import { Box, Chip, IconButton, Tooltip, Typography } from "@mui/material";
import { styled } from "@mui/system";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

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
const Typography3 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 600,
}));
const Typography1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600,
}));
function Detail({
  stateDashboardType,
  search,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
  handleFilter,
}) {
  const dispatch = useDispatch();
  const filterState = useSelector((state) => state.filterReducer);
  const { allContainerType } = useSelector((state) => state.containerReducer);
  const {
    measureOptions,
    containerMeasureOptions,
    capacityOptions,
    binColorOptions,
    binSizeOptions,
    binPositionOptions,
    liftStatusOptions,
    liftTypeOptions,
    containerTypeOptions,
    serialsList,
    containerFullnessOptions,
    truckWeightMeasureOptions,
    vehicleTypeOptions,
    vehicleTypeWeightOptions,
    input3MeasureOptions,
    containerCollectedOptions,
    craneMeasure,
    input4Serials,
    containerConnectivity,
    containerClass,
    workplanMode
  } = filterState;
  const {t:translate} = useTranslation()

  const { Locations } = useSelector((state) => state.locationReducer);

  const [active, setActive] = useState("City");
  const [activeData, setActiveData] = useState(null);

  const handleAddVechile = (option, showOnlyName, single = false) => {
    if (!single) {
      console.log("showOnlyName", showOnlyName);
      dispatch(
        setFilter({
          name: showOnlyName,
          value: [...filterState[showOnlyName], option],
        })
      );
    } else {
      dispatch(
        setFilter({
          name: showOnlyName,
          value: [option],
        })
      );
    }
  };
  const handleRemoveVechile = (option, showOnlyName) => {
    dispatch(
      setFilter({
        name: showOnlyName,
        value: filterState[showOnlyName].filter((el) => el !== option),
      })
    );
  };

  const handleAddParentData = (option) => {
    console.log(option);
    dispatch(
      setFilterControl({
        [option?.filterName]: true,
      })
    );
    stateDashboardType === "truck"
      ? setSelectedMeasure([...stateSelectedMeasure, option?.value])
      : setStateSelectedContainerMeasures([
          ...stateSelectedContainerMeasures,
          option?.value,
        ]);
  };

  const handleRemoveParentData = (option) => {
    console.log("optionss=>", option);
    dispatch(
      setFilterControl({
        [option?.filterName]: false,
      })
    );
    stateDashboardType === "truck"
      ? setSelectedMeasure(
          stateSelectedMeasure?.filter((value) => value !== option?.value)
        )
      : setStateSelectedContainerMeasures(
          stateSelectedContainerMeasures?.filter(
            (value) => value !== option?.value
          )
        );
  };

  const newOptions = measureOptions
    ?.filter((d) => d.name !== "Serial")
    .map((el) => {
      if (el?.name?.toLowerCase().includes("capacity")) {
        return {
          ...el,
          options: capacityOptions,
          showOnlyName: "selectedCapacityOptions",
        };
      }
      if (el?.name?.toLowerCase().includes("position")) {
        return {
          ...el,
          options: binPositionOptions,
          showOnlyName: "selectBinPositionOptions",
        };
      }
      if (el?.name?.toLowerCase().includes("size")) {
        return {
          ...el,
          options: binSizeOptions,
          showOnlyName: "selectBinSizeOptions",
        };
      }
      if (el?.name?.toLowerCase().includes("color")) {
        return {
          ...el,
          options: binColorOptions,
          showOnlyName: "selectBinColorOptions",
        };
      }
      if (el?.name?.toLowerCase().includes("status")) {
        return {
          ...el,
          options: liftStatusOptions,
          showOnlyName: "selectLiftStatusOptions",
        };
      }
      if (el?.name?.toLowerCase().includes("type")) {
        return {
          ...el,
          options: liftTypeOptions,
          showOnlyName: "selectLiftTypeOptions",
          singleSelect: true,
        };
      }
      if (el?.name?.toLowerCase().includes("serial")) {
        return {
          ...el,
          options: serialsList,

          showOnlyName: "selectSerial",
        };
      }
      return el;
    });

  const newOptions1 = containerMeasureOptions?.map((el) => {
    if (el?.name?.toLowerCase().includes("fill")) {
      return {
        ...el,
        options: containerFullnessOptions,
        showOnlyName: "selectedContainerFullnessOptions",
      };
    }

    if (el?.name?.toLowerCase().includes("status")) {
      return {
        ...el,
        options: liftStatusOptions,
        showOnlyName: "selectLiftStatusOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("type")) {
      return {
        ...el,
        options:
          (allContainerType?.results &&
            allContainerType?.results.map((el) => ({
              name: el?.name,
              value: el?.name,
            }))) ??
          [],

        showOnlyName: "selectContainerTypeOptions",
      };
    }
    if (el?.name?.toLowerCase().includes("connectivity")) {
      return {
        ...el,
        options: containerConnectivity,
        showOnlyName: "selectedContainerConnectivity",
      };
    }
    return el;
  });
  const newOptions2 = input3MeasureOptions
    ?.filter(
      (d) =>
        !d.name?.toLowerCase().includes("position") ||
        !d.name?.toLowerCase().includes("capacity")
    )
    .map((el) => {
      if (el?.name?.toLowerCase().includes("status")) {
        return {
          ...el,
          options: containerCollectedOptions,

          showOnlyName: "selectLiftStatusOptions",
        };
      }
      if (el?.name?.toLowerCase().includes("type")) {
        return {
          ...el,
          options: liftTypeOptions,
          showOnlyName: "selectLiftTypeOptions",
          singleSelect: true,
        };
      }
      if (el?.name?.toLowerCase().includes("dumpster")) {
        return {
          ...el,
          options: serialsList,

          showOnlyName: "selectSerial",
        };
      }
      return el;
    });
  const newOptions4 = !craneMeasure
    ? []
    : craneMeasure.map((el) => {
        if (el?.name?.toLowerCase().includes("dumpster")) {
          return {
            ...el,
            options: input4Serials,
            showOnlyName: "selectSerial",
          };
        }
        if (el?.name?.toLowerCase().includes("color")) {
          return {
            ...el,
            options: binColorOptions,

            showOnlyName: "selectBinColorOptions",
          };
        }
        if (el?.name?.toLowerCase().includes("status")) {
          return {
            ...el,
            options: containerCollectedOptions,

            showOnlyName: "selectLiftStatusOptions",
          };
        }
        if (el?.name?.toLowerCase().includes("type")) {
          return {
            ...el,
            options: liftTypeOptions,
            showOnlyName: "selectLiftTypeOptions",
            singleSelect: true,
          };
        }
        if (el?.name?.toLowerCase().includes("class")) {
          return {
            ...el,
            options: containerClass,
            showOnlyName: "selectedContainerClass",
          };
        }

        return el;
      });
  console.log(
    "newOptions2",
    newOptions2,
    active,
    activeData,
    stateDashboardType
  );
  const newOptions3 = truckWeightMeasureOptions?.map((el) => {
    if (el?.value === "vehicleType") {
      return {
        ...el,
        options: vehicleTypeOptions,
        showOnlyName: "selectedVehicleType",
        singleSelect: false,
      };
    }
    if (el?.value === "weightType") {
      return {
        ...el,
        options: vehicleTypeWeightOptions,
        showOnlyName: "selectedVehicleWeight",
        singleSelect: true,
      };
    }
    if (el?.value === "Entrance Point") {
      return {
        ...el,
        options: Locations,
        showOnlyName: "selectedEntrancePoint",
      };
    }
    if (el?.value === "Exit Point") {
      return {
        ...el,
        options: Locations,
        showOnlyName: "selectedExitPoint",
      };
    }
  });

  useEffect(() => {
    setActive(
      stateDashboardType === "input3"
        ? newOptions2[0]?.name
        : stateDashboardType === "weightDisposal"
        ? newOptions3[0]?.name
        : stateDashboardType === "truck"
        ? newOptions[0]?.name
        : stateDashboardType === "input4"
        ? newOptions4[0]?.name
        : newOptions1[0]?.name
    );
  }, [stateDashboardType]);
  useEffect(() => {
    let opt =
      stateDashboardType === "input3"
        ? newOptions2
        : stateDashboardType === "weightDisposal"
        ? newOptions3
        : stateDashboardType === "truck"
        ? newOptions
        : stateDashboardType === "input4"
        ? newOptions4
        : newOptions1;
    const defaultValue =
      stateDashboardType === "input3"
        ? newOptions2[0]
        : stateDashboardType === "weightDisposal"
        ? newOptions3[0]
        : stateDashboardType === "truck"
        ? newOptions[0]
        : stateDashboardType === "input4"
        ? newOptions4[0]
        : newOptions1[0];
    setActiveData(
      opt.find((el) => el?.name.toLowerCase() === active.toLowerCase()) ??
        defaultValue
    );
  }, [stateDashboardType, active]);

  return (
    <Box>
      <Box margin={"12px 0"}>
        <Typography1>
          {stateDashboardType === "input4"
            ? translate("Dumpster Info")
            : stateDashboardType === "weightDisposal"
            ? translate("Weight Info")
            : translate("Select Bin Detail")}
        </Typography1>
      </Box>
      <Box
        display="flex"
        alignItems="center"
        gap={"5px"}
        maxWidth={"100%"}
        overflow="auto"
        paddingBottom={"21px"}
        margin={"12px 0"}
      >
        {stateDashboardType === "weightDisposal"
          ? newOptions3.map((d) => (
              <StyledChip
                label={translate(d?.name)}
                active={active === d?.name}
                onClick={() => {
                  setActive(d?.name);
                }}
              />
            ))
          : stateDashboardType === "input3"
          ? newOptions2.map((d) => (
              <StyledChip
                label={translate(d?.name)}
                active={active === d?.name}
                onClick={() => {
                  setActive(d?.name);
                }}
              />
            ))
          : stateDashboardType === "truck"
          ? newOptions.map((d) => (
              <StyledChip
                label={translate(d?.name)}
                active={active === d?.name}
                onClick={() => {
                  setActive(d?.name);
                }}
              />
            ))
          : stateDashboardType === "input4"
          ? newOptions4.map((d) => (
              <>
                <StyledChip
                  label={translate(d?.name)}
                  active={active === d?.name}
                  onClick={() => {
                    setActive(d?.name);
                  }}
                />
              </>
            ))
          : newOptions1.map((d) => (
              <StyledChip
                label={translate(d?.name)}
                active={active === d?.name}
                onClick={() => {
                  setActive(d?.name);
                }}
              />
            ))}
      </Box>
      <Box>
        <Box
          display={"flex"}
          flexWrap={"wrap"}
          alignItems={"center"}
          gap={"8px"}
          maxHeight={"189px"}
          overflow={"auto"}
          maxWidth={"820px"}
        >
          {console.log("activeData==>", activeData)}
          {activeData &&
            activeData.options &&
            activeData?.options
              .filter((el) =>
                el?.name?.toLowerCase().includes(search.toLowerCase())
              )
              .map((item) => {
                let selected = item?.value
                  ? filterState[activeData?.showOnlyName]?.includes(item?.value)
                  : filterState[activeData?.showOnlyName]?.includes(item?.name);
                let setSelected = activeData.setSelected;
                console.log("items", item, selected, activeData);
                return (
                  <Box key={item?.id} sx={{ cursor: "pointer" }}>
                    <Box
                      display="flex"
                      justifyContent={"center"}
                      alignItems="center"
                      width="98px"
                      borderRadius={"12px"}
                      height="98px"
                      bgcolor="#F8F8F8"
                      position="relative"
                      margin={"0 auto"}
                      sx={{
                        border: selected ? "1px solid " : "none",
                        borderColor: selected ? "success.main" : "none",
                      }}
                      onClick={() => {
                        console.log("selected", selected, item);
                        if (selected) {
                          handleRemoveVechile(
                            item?.value,
                            activeData?.showOnlyName,
                            activeData?.singleSelect ?? false
                          );
                        } else {
                          handleAddVechile(
                            item.value,
                            activeData?.showOnlyName,
                            activeData?.singleSelect ?? false
                          );
                        }
                        handleFilter(false);
                      }}
                      p={"0 10px"}
                    >
                      <Typography3
                        color={selected ? "success.main" : "black"}
                        variant="body1"
                        style={{ wordBreak: "break-word" }}
                      >
                        {item?.name
                          ? translate(item?.name).toUpperCase()
                          : translate(item?.value)}
                      </Typography3>
                      {selected && (
                        <CheckCircle
                          sx={{
                            color: "success.main",
                            position: "absolute",
                            bottom: "6px",
                            right: "4px",
                          }}
                        />
                      )}
                      {selected && (
                        <IconButton
                          sx={{
                            position: "absolute",
                            top: "2px",
                            right: "2px",
                            bgcolor: "#E6E6E6",
                          }}
                        >
                          <Close
                            sx={{
                              color: "text.primary",
                              fontSize: "12px",
                            }}
                          />
                        </IconButton>
                      )}
                    </Box>
                    <Tooltip title={translate(item?.name ?? item?.value)}>
                      <Typography
                        color={selected ? "success.main" : "black"}
                        sx={{
                          fontSize: "12px",
                          maxWidth: "97px",
                          margin: "0 auto",
                        }}
                      >
                        {translate(item?.name ?? item?.value).slice(0, 12)}{" "}
                        {item?.name
                          ? item?.name.length >= 12
                            ? "..."
                            : ""
                          : item?.value.length >= 12
                          ? "..."
                          : ""}
                      </Typography>
                    </Tooltip>
                  </Box>
                );
              })}
        </Box>
      </Box>
    </Box>
  );
}

export default Detail;
