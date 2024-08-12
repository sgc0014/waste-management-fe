import {
  Typography as MuiTypography,
  styled,
  Box,
  Chip,
  IconButton,
  InputAdornment,
  TextField,
  Tooltip,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import {
  CheckCircle,
  Close,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Search,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const StyledChip1 = styled((props) => {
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

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "18px",
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
}));
const Rules = ({ handleReset, enableTab, setEnableTab }) => {
  const dispatch = useDispatch();
  const sliderRef = useRef();
  const {t:translate} = useTranslation()

  const {
    selectedContainers,
    multiType,
    vechiles,
    vehicleListing,
    selectedVechile,
    containerGroup,
    containerGroupOptions,
    containergroupResponse,
    newRule,
    ruleList,
    selectedRuleList,
    containerOptions,
    selectedRegion,
    selectedSite,
  } = useSelector((state) => state.workplanReducer);
  const {
    containers: newRuleContainers,
    regular_bin_vehicles,
    container_sites,
    larger_container_vehicles,
    container_regions,
    fleet_vehicles,
    containers_groups,
    container_groups,
  } = newRule;

  const { containers } = useSelector((state) => state.filterReducer);

  const { allContainersLimited: allContainers } = useSelector(
    (state) => state.containerReducer
  );
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);

  const [active, setActive] = useState(translate("Container"));
  const [options, setOptions] = useState([]);
  const [activeData, setActiveData] = useState(null);
  const [search, setSearch] = useState("");
  console.log("containerGroupOptions", containerGroupOptions);
  useEffect(() => {
    setOptions([
      {
        name: translate("Container"),
        options: !!allContainers.length
          ? allContainers.map((el) => ({
              name: el?.container_name,
              value: el?.id,
            }))
          : [],
        selected: newRuleContainers,
        setSelected: () => {},
        type:'container'
      },
      {
        name: translate("Container group"),
        options: containerGroupOptions,
        selected: containers_groups,
        setSelected: () => {},
        type:'containerGroup'
      },
      {
        name: translate("Container Region"),
        options: Region
          ? Region.filter((el) =>
              !!selectedRegion.length ? selectedRegion.includes(el?.name) : true
            ).map((el) => ({
              name: el?.name,
              value: el?.id,
            }))
          : [],
        selected: container_regions,
        setSelected: () => {},
        type:'containerRegion'

      },
      {
        name: translate("Site"),
        options: Sites
          ? Sites.filter((el) =>
              !!selectedSite.length ? selectedSite.includes(el?.name) : true
            ).map((el) => ({
              name: el?.name,
              value: el?.id,
            }))
          : [],
        selected: container_sites,
        setSelected: () => {},
        type:'containerSite'

      },
      
    ]);
  }, [Sites, Region, containerGroupOptions, allContainers]);

  useEffect(() => {
    setActiveData(options.find((el) => el?.name === active));
  }, [active, options]);

  const handleAddVechile = (vechile, type) => {
    console.log("ttype", type, vechile, containerOptions);
    if (type === "container") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            containers: [...newRuleContainers, vechile],
            // regular_bin_vehicles: [],
          },
        })
      );
    } else if (type === "containerGroup") {
      // let finalGroupId = [...container_groups, vechile?.value];

      // const selectedContainerGroup = containergroupResponse.filter((el) =>
      //   finalGroupId.includes(el?.id)
      // );

      // let selectedContainers = [];

      // selectedContainerGroup.forEach((data) => {
      //   const groupContainers = data?.containers ?? [];

      //   selectedContainers = [...selectedContainers, ...groupContainers];
      // });

      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_groups: [...container_groups, vechile],
            // container_groups: finalGroupId,
            // containers: selectedContainers.map(
            //   data => data?.container_id
            // ),
          },
        })
      );
    } else if (type === "containerRegion") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_regions: [...container_regions, vechile],
          },
        })
      );
    } else if (type === "containerSite") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_sites: [...container_sites, vechile],
          },
        })
      );
    } else if (type === "regular") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: [...regular_bin_vehicles, vechile],
            // containers: [],
          },
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            larger_container_vehicles: [...larger_container_vehicles, vechile],
            // containers: [],
          },
        })
      );
    }
  };
  const handleRemoveVechile = (vechile, type) => {
    console.log("tttype", type, newRule, vechile);
    if (type === "container") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            containers: newRuleContainers?.filter((el) =>
              el.hasOwnProperty("value")
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            ),
            // regular_bin_vehicles: [],
          },
        })
      );
    } else if (type === "containerGroup") {
      // let finalGroupId = containerGroup.filter((el) => el !== vechile?.value);

      // const selectedContainerGroup = containergroupResponse.filter((el) =>
      //   finalGroupId.includes(el?.id)
      // );

      // let selectedContainers = [];

      // selectedContainerGroup.forEach((data) => {
      //   selectedContainers = [...selectedContainers, ...data?.containers];
      // });

      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_groups: container_groups?.filter((el) =>
              el.hasOwnProperty("value")
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            ),

            // container_groups: finalGroupId,
            // containers: selectedContainers.map(
            //   data => data?.container_id
            // ),
          },
        })
      );
    } else if (type === "containerRegion") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_regions: container_regions?.filter((el) =>
              el.hasOwnProperty("value")
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            ),
          },
        })
      );
    } else if (type === "containerSite") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            container_sites: container_sites?.filter((el) => el !== vechile),
          },
        })
      );
      console.log(
        "tttype",
        container_sites?.filter((el) => el !== vechile)
      );
    } else if (type === "regular") {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            regular_bin_vehicles: regular_bin_vehicles?.filter((el) =>
              el.hasOwnProperty("value")
                ? el?.value !== vechile?.value
                : el !== vechile?.value
            ),
            // containers: [],
          },
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          newRule: {
            ...newRule,
            larger_container_vehicles: [...larger_container_vehicles, vechile],
            // containers: [],
          },
        })
      );
    }
  };
  const handleSetTab = (value) => {
    setEnableTab(value);
  };

  const handleAddParentData = (value) => {
    dispatch(
      setWorkplanAllFilter({
        multiType: [...multiType, value],
      })
    );
  };
  const handleSelectAll = (type) => {};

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

  return (
    <Box className={"test"}>
      <Box>
        <Box margin={"12px 0"}>
          <Typography1>{translate("Choose Sensors/containers to be collected")}</Typography1>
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
            margin={"12px 0"}
          >
            {options.map((d) => (
              <StyledChip1
                label={d?.name}
                active={active === d?.name}
                onClick={() => {
                  setActive(d?.name);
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
          <Box position={"absolute"} left={"1px"} top={"-1px"}>
            {/* {isScrollable && ( */}
            <IconButton onClick={scrollToRight}>
              <KeyboardArrowLeft />
            </IconButton>
            {/* )} */}
          </Box>
          <Box position={"absolute"} right={"1px"} top={"-1px"}>
            {/* {isScrollable && ( */}
            <IconButton onClick={scrollToLeft}>
              <KeyboardArrowRight />
            </IconButton>
            {/* )} */}
          </Box>
          <Box
            ml={"51px"}
            mr={"51px"}
            display={"flex"}
            alignItems={"center"}
            gap={"8px"}
            overflow={"auto"}
            maxWidth={"820px"}
            ref={sliderRef}
          >
            {activeData &&
              activeData.options &&
              activeData?.options
                .filter((el) =>
                  el?.name?.toLowerCase().includes(search.toLowerCase())
                )
                .map((item) => {
                    const final = activeData.selected
                  ? activeData.selected.map((el) => el?.value ?? el ?? el?.id)
                  : [];
                const selected =
                  final?.includes(item?.value) ||
                  final?.includes(item.name) ||
                  final?.includes(item) ||
                  final?.includes(item.id);


                  return (
                    <StyledChip1
                      key={item?.id}
                      label={item?.name}
                      active={selected}
                      onClick={() => {
                        if (selected) {
                          handleAddVechile(item,item?.type)

                        } else {
                          handleRemoveVechile(item,item?.type)
                        }
                        // handleFilter(false)
                      }}
                    />
                  );
                })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Rules;
