import { filterDestinationStart, setAllFilter } from "@/Redux/Action/mapAction";
import {
  CheckCircle,
  Close,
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
  Tooltip,
  Typography,
} from "@mui/material";
import { styled } from "@mui/system";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Expand from "./components/Expand";
import Places from "../../../../assets/images/Places.svg";
import WorkplanTab from "@/Pages/newWorkplan/components/Workplanlist/WorkplanTab";
import ListTab from "@/Components/ListTab";
import { useTranslation } from "react-i18next";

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
const Typography1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600,
}));
const Typography3 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "36px",
}));
function FilterDestinations({ setZoom }) {
  const {t:translate} = useTranslation()

  const sliderRef = useRef();
  const dispatch = useDispatch();
  const { searchMode, cityData, searchValue,placeActiveTab,  } = useSelector(
    (state) => state.mapReducer
  );
  const [currentSearch, setCurrentSearch] = React.useState(null);

  useEffect(() => {
    if (searchMode === "country") {
      dispatch(setAllFilter({ searchValue: "Israel", searchId: null }));
    }
  }, [searchMode]);

  const handleSearchInput = (value) => {
    setCurrentSearch(value);

    if (searchMode !== "country") {
      //get searchValue id for django api
      console.log("searchValue==>", value);
      const cityPolygon = cityData?.find((el) => el?.name === value);
      dispatch(
        setAllFilter({ searchValue: value, searchPolygon: cityPolygon ?? null })
      );
    } else {
      dispatch(setAllFilter({ searchValue: value, searchPolygon: null }));
    }
    dispatch(filterDestinationStart());
    if (setZoom) {
      setZoom(6);
    }
  };

  const { Cities } = useSelector((state) => state.cityReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);

  const [active, setActive] = useState("country");
  const [options, setOptions] = useState([]);
  const [activeData, setActiveData] = useState({
    id: "Country",
    name: translate("Country"),
    options: [
      {
        id: "Israel",
        name: "Israel",
        value: "Israel",
      },
    ],
  });
  const [search, setSearch] = useState("");

  useEffect(() => {
    setOptions([
      {
        id: "Country",
        name: translate("Country"),
        options: [
          {
            id: "Israel",
            name: "Israel",
            value: "Israel",
          },
        ],
      },
      {
        id: "City",

        name: ("City"),
        options: Cities,
      },
      {
        id: "Zone",

        name: ("Zone"),
        options: Zones,
      },
      {
        id: "Region",

        name: ("Region"),
        options: Region,
      },
      {
        id: "Site",

        name: ("Site"),
        options: Sites,
      },
    ]);
  }, [Cities, Zones, Sites, Region]);

  useEffect(() => {
    setActiveData(
      options.find((el) => el?.id?.toLowerCase() === active?.toLowerCase())
    );
  }, [active, options]);
  console.log("sliderRef", active, searchMode, activeData);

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
  const setActiveTab = (tab)=>{
    dispatch(setAllFilter({
      placeActiveTab:tab
    }))
  }

  return (
    <Box >
     <ListTab
                tabs={[
                  { title: "All Places", value: "all" },
                  { title: "My Places", value: "user" },
                  { title: "Shared Places", value: "shared" },
                ]}
                active={placeActiveTab}
                setActive={setActiveTab}
              />
              <Box pb={'10px'}></Box>
     <Expand
      defaultValue={true}
      ExpandView={
        <Box ml={"8px"}>
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            alignItems={"center"}
            mb={"15px"}
            width={"100%"}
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
                <StyledChip
                  label={translate(d?.name)}
                  style={{ fontSize: "14px" }}
                  active={active.toLowerCase() === d?.id?.toLowerCase()}
                  onClick={() => {
                    setActive(d?.name);
                    dispatch(setAllFilter({ searchMode: d?.id.toLowerCase() }));
                    if (d?.id.toLowerCase() === "country") {
                      dispatch(filterDestinationStart());
                    }
                  }}
                />
              ))}
            </Box>
          </Box>
          <Box>

          </Box>
          <Box position={"relative"}>
            <Box position={"absolute"} left={"-15px"} top={"50px"}>
              {/* {isScrollable && ( */}
              <IconButton onClick={scrollToRight}>
                <KeyboardArrowLeft />
              </IconButton>
              {/* )} */}
            </Box>
            <Box position={"absolute"} right={"-9px"} top={"51px"}>
              {/* {isScrollable && ( */}
              <IconButton onClick={scrollToLeft}>
                <KeyboardArrowRight />
              </IconButton>
              {/* )} */}
            </Box>
            {console.log("activeData", activeData)}
            <Box textAlign={'left'} mb={'20px'}>
            <TextField
          sx={{ maxWidth: '160px' }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                
                <Search />
              </InputAdornment>
            ),
            style: {
              height: '33px'
            }
          }}
          placeholder={translate('Search')}
        />
              </Box>

            <Box
              ml={"35px"}
              mr={"51px"}
              pb={"25px"}
              display={"flex"}
              alignItems={"center"}
              gap={"25px"}
              maxHeight={"189px"}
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
                    let selected = searchValue;
                    return (
                      <Tooltip PopperProps={{style:{zIndex:99999}}} sx={{zIndex:99999}} title={item?.name}>
                        <Box key={item?.id} sx={{ cursor: "pointer" }}>
                          <Box
                            display="flex"
                            justifyContent={"center"}
                            alignItems="center"
                            minWidth={
                              selected?.includes(item?.name) ? "104px" : "75px"
                            }
                            borderRadius={"5px"}
                            height="36px"
                            bgcolor={
                              selected?.includes(item?.name) ? "#fff" : "#eee"
                            }
                            position="relative"
                            margin={"0 auto"}
                            sx={{
                              border: selected?.includes(item?.name)
                                ? "1px solid #dddd"
                                : "1px solid #dddd",
                                padding:"0px 0px 0px 8px",
                                whiteSpace:"nowrap"
                            }}
                            onClick={() => {
                              console.log("selected", selected, item);
                              if (activeData?.id !== "Country") {
                                if (selected?.includes(item?.name)) {
                                  handleSearchInput();
                                } else {
                                  handleSearchInput(item?.name);
                                }
                              }

                              // handleFilter(false)
                            }}
                          >
                            <Typography3
                              color={
                                selected?.includes(item?.name)
                                  ? "success.main"
                                  : "black"
                              }
                              variant="body1"
                              sx={{ fontSize: "12px", marginRight: "7px" }}
                            >
                              {item?.name}{" "}
                            </Typography3>
                            {selected?.includes(item?.name) && (
                              <IconButton
                                sx={{
                                  bgcolor: "#E6E6E6",
                                  padding: "4px",
                                }}
                              >
                                <Close
                                  sx={{
                                    color: "text.primary",
                                    fontSize: "10px",
                                  }}
                                />
                              </IconButton>
                            )}
                            {selected?.includes(item?.name) && (
                              <CheckCircle
                                sx={{
                                  color: "success.main",
                                  fontSize: "17px",
                                }}
                              />
                            )}
                          </Box>
                        </Box>
                      </Tooltip>
                    );
                  })}
            </Box>
          </Box>
        </Box>
      }
      CollapseView={
        <Box display={"flex"} alignItems={"center"} gap={"4px"}>
          <Box display={"flex"} alignItems={"center"} gap={"8px"}>
            <img src={Places} alt="place" />
            <Typography sx={{ color: (theme) => theme.palette.grey1.main }}>
              {translate('Place')}:
            </Typography>
          </Box>
          <Typography sx={{ color: (theme) => theme.palette.grey1.main }}>
            {searchValue}
          </Typography>
        </Box>
      }
    />
    </Box>
   
  );
}

export default FilterDestinations;
