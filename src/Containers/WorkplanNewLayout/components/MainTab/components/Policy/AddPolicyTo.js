
import { Button, Popover, Typography, styled } from "@mui/material";
import { Box } from "@mui/system";
import React, { memo, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AnchorPopOver } from "./AnchorPopOver";
import { getLinkedContainersCount } from "@/API/Container/Container";
import { GET_LINKED_CONTAINER } from "@/Redux/Action/types";
import { useTranslation } from "react-i18next";

const StyledButton = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme, viewMode }) => ({
  background: "rgba(245, 248, 250, 1)",
  width: "100%",
  padding: "13px 8px",
  border: viewMode ? "1px solid rgba(214, 214, 214, 1)" : "unset",
  justifyContent: viewMode ? localStorage.getItem("language") === "he" ? "right" : "left" : "center",

}));
export const AddPolicyTo = memo(
  ({
    setOpenPopup,
    quickEditPolicy,
    previewMode = false,
    altDesign = false,
    selectedCity = [],
    stateSelectedRegion = [],
    stateSelectedSite = [],
    selectedZone = [],
    container_groups_selected = [],
    cities_selected = [],
    zones_selected = [],
    regions_selected = [],
    sites_selected = [],
    containers_selected = [],
    handleApply,
    header,
    selectHeader,
    viewMode = false,
  }) => {
  const {t:translate} = useTranslation()

    const dispatch = useDispatch()
    const [containerCities, setContainerCities] = useState([]);
    const [containerZones, setContainerZones] = useState([]);
    const [containerGroup, setContainerGroup] = useState([]);
    const [containerRegion, setContainerRegion] = useState([]);
    const [containerSite, setContainerSite] = useState([]);
    const [containers, setContainers] = useState([]);

    useEffect(()=>{
      if(containers_selected && !!containers_selected.length){

        let containerId = containers_selected.map(d => d?.id)

        getLinkedContainersCount(
          {
            containerId
          }
        )
          .then((response) => {
            dispatch({
              type: GET_LINKED_CONTAINER,
              payload: response?.data,
            });
    
          })
          .catch((error) => {
           
          });
      
      }

    },[containers_selected])

    useEffect(() => {
      container_groups_selected && setContainerGroup(container_groups_selected ?? []);
      cities_selected && setContainerCities(cities_selected ?? []);
      zones_selected && setContainerZones(zones_selected ?? []);
      regions_selected && setContainerRegion(regions_selected ?? []);
      sites_selected && setContainerSite(sites_selected ?? []);
      containers_selected && setContainers(containers_selected ?? []);
    }, [
      container_groups_selected,
      cities_selected,
      zones_selected,
      sites_selected,
      containers_selected,
      regions_selected,
    ]);

    const { allContainersLimited: allContainers, allContainersGroupLimited,linkedContainer } =
      useSelector((state) => state.containerReducer);
    const { Sites ,linkedSite} = useSelector((state) => state.siteReducer);
    const { Region,linkedRegion } = useSelector((state) => state.regionReducer);
    const { Cities,linkedCity } = useSelector((state) => state.cityReducer);
    const { Zones ,linkedZone} = useSelector((state) => state.zoneReducer);

    const [anchorEl, setAnchorEl] = React.useState(null);
    console.log("previewMode", previewMode);

    const open =setOpenPopup ? quickEditPolicy && Boolean(anchorEl): Boolean(anchorEl);


    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
      setOpenPopup && setOpenPopup(true)
    };

    const handleClose = () => {
      setAnchorEl(null);
      setOpenPopup && setOpenPopup(false)

    };

    const [search, setSearch] = React.useState("");

    const PolicyIcon = (color = "#7239EA") => {
      return (
        <svg
          width="15"
          height="16"
          viewBox="0 0 15 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{margin:'0 5px'}}
        >
          <path
            d="M3.55263 7.2H1.97368V12.8H3.55263V7.2ZM8.28947 7.2H6.71053V12.8H8.28947V7.2ZM15 14.4H0V16H15V14.4ZM13.0263 7.2H11.4474V12.8H13.0263V7.2ZM7.5 1.808L11.6132 4H3.38684L7.5 1.808ZM7.5 0L0 4V5.6H15V4L7.5 0Z"
            fill={color}
          />
        </svg>
      );
    };
  
  
  const memoizedMenuItems = useMemo(() => {
    const menuItems = [
      {
        name: `Container`,
        options:
          allContainers ?
          allContainers?.map((d) => ({ ...d, name: d?.container_name ?? d?.name })): [],
        selected: containers ?? [],
      },
      {
        name: `Container Group`,
        options: allContainersGroupLimited,
        selected: containerGroup ?? [],
      },
     
      {
        name: `Container City`,
        options: 
        stateSelectedSite.length !== 0 ||
        stateSelectedRegion.length !== 0 ||
        selectedZone.length !== 0
        ?
        linkedCity?.results:
        linkedContainer?.results && linkedContainer?.results?.link_city ?
        linkedContainer?.results?.link_city:
        Cities
          ? Cities.filter((d) =>
              !!selectedCity.length ? selectedCity.includes(d?.name) : true
            )
          : [],
        selected: containerCities ?? [],
      },
      {
        name: `Container Zone`,
        options: 
        stateSelectedSite.length !== 0 ||
        selectedCity.length !== 0 ||
        stateSelectedRegion.length !== 0 
        ?
        linkedZone?.results:
        linkedContainer?.results && linkedContainer?.results?.link_zone ?
        linkedContainer?.results?.link_zone:
        Zones
          ? Zones.filter((d) =>
              !!selectedZone.length ? selectedZone.includes(d?.name) : true
            )
          : [],
        selected: containerZones ?? [],
      },
      {
        name: `Container Region`,
        options: 
        stateSelectedSite.length !== 0 ||
        selectedCity.length !== 0 ||
        selectedZone.length !== 0
        ?
        linkedRegion?.results:
        linkedContainer?.results && linkedContainer?.results?.link_region ?
        linkedContainer?.results?.link_region:
        Region
          ? Region.filter((d) =>
              !!stateSelectedRegion.length
                ? stateSelectedRegion?.includes(d?.name)
                : true
            )
          : [],
        selected: containerRegion ?? [],
      },
      {
        name: `Container Site`,
        options:
        selectedCity.length !== 0 ||
        stateSelectedRegion.length !== 0 ||
        selectedZone.length !== 0
        ?
        linkedSite?.results:
        linkedContainer?.results && linkedContainer?.results?.link_site ?
        linkedContainer?.results?.link_site:
        Sites
          ? Sites.filter((d) =>
              !!stateSelectedSite.length
                ? stateSelectedSite.includes(d?.name)
                : true
            )
          : [],
        selected: containerSite ?? [],
      },
    ];
    return menuItems;
  }, [
    // List all dependencies here
    allContainers,
    allContainersGroupLimited,
    linkedCity,
    linkedZone,
    linkedRegion,
    linkedSite,
    Cities,
    Zones,
    Sites,
    Region,
    selectedCity,
    selectedZone,
    stateSelectedSite,
    stateSelectedRegion,
    containers,
    containerGroup,
    containerCities,
    containerZones,
    containerRegion,
    containerSite,
  ]);
console.log('menuItems',memoizedMenuItems)

    return (
      <>
        {altDesign ? (
          <Box
            width={"100%"}
            justifyContent={"end"}
            flex={1}
            display={"flex"}
            alignItems={"center"}
            gap={"0"}
          >
            <Box
              display={"flex"}
              flexDirection={"column"}
              width={"100%"}
              alignItems={"start"}
              pb={"8px"}
            >
              <Typography
                style={{
                  fontSize: "13px",
                  textTransform: "none",
                  color: "rgba(113, 113, 113, 1)",
                }}
              >
                {(header) ?? translate( "Apply Policy to") + ".."}
              </Typography>
              {selectHeader ? (
                <StyledButton
                  viewMode={viewMode}
                  onClick={handleClick}
                  style={{ flex: 1 }}
                >
                  <Typography
                    style={{
                      fontSize: "13px",
                      textTransform: "none",
                      color: "rgba(113, 113, 113, 1)",
                    }}
                  >
                    {(selectHeader) ?? ""}
                  </Typography>
                </StyledButton>
              ) : (
                <StyledButton
                  viewMode={viewMode}
                  onClick={handleClick}
                  startIcon={PolicyIcon("black")}
                  style={{ flex: 1 }}
                >
                  <Typography
                    style={{
                      fontSize: "13px",
                      textTransform: "none",
                      color: "rgba(113, 113, 113, 1)",
                    }}
                  >
                    {translate("Select") + '..'}
                  </Typography>
                </StyledButton>
              )}
            </Box>
          </Box>
        ) : (
          <Box
            width={"100%"}
            justifyContent={"end"}
            flex={1}
            display={"flex"}
            alignItems={"center"}
            gap={"0"}
            sx={{ padding: "3px 10px" }}
          >
            <StyledButton
              viewMode={viewMode}
              onClick={handleClick}
              startIcon={PolicyIcon("black")}
              style={{ flex: 1 }}
            >
              <Typography
                style={{
                  fontSize: "13px",
                  textTransform: "none",
                  color: "rgba(113, 113, 113, 1)",
                  margin:'0px 13px 0px 0px'
                }}
              >
                {(selectHeader) ?? translate( "Apply Policy to") + ".."}
              </Typography>
            </StyledButton>
          </Box>
        )}
        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          disableScrollLock={true}
          PaperProps={{
            sx: {
              boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
              borderRadius: "6px",
              marginTop: "6px",
              padding: "3px 19px 3px 14px",
              width: "259px",
              position: "relative",
            direction:localStorage.getItem("language") === "he" ? "rtl" : "ltr",

            },
          }}
        >
          {memoizedMenuItems.map((menuData) => {
            return (
              <AnchorPopOver
                title={"Add " + menuData?.name}
                name={menuData?.name}
                selected={menuData?.selected}
                options={menuData?.options}
                handleClickOption={(data) => {
                  handleClose();

                  let finlalPolicy = {};
                  if (menuData?.name?.includes("Group")) {
                    setContainerGroup(data);
                    finlalPolicy["container_groups"] = data;
                  } else if (menuData?.name?.includes("City")) {
                    setContainerCities(data);
                    finlalPolicy["cities"] = data;
                  } else if (menuData?.name?.includes("Zone")) {
                    setContainerZones(data);
                    finlalPolicy["zones"] = data;
                  } else if (menuData?.name?.includes("Region")) {
                    setContainerRegion(data);
                    finlalPolicy["regions"] = data;
                  } else if (menuData?.name?.includes("Site")) {
                    setContainerSite(data);
                    finlalPolicy["sites"] = data;
                  } else {
                    finlalPolicy["containers"] = data;
                  }
                  handleApply(finlalPolicy);
                  // dispatch(saveWorkplanPolicySave(finlalPolicy, () => {}));
                }}
              />
            );
          })}
        </Popover>
      </>
    );
  }
);
