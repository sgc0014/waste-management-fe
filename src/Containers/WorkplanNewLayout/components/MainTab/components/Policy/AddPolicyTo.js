import { Popover, Typography } from "@mui/material";
import { Box } from "@mui/system";
import React, { memo, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { StyledButton } from "./SinglePolicy";
import { AnchorPopOver } from "./AnchorPopOver";
import { saveWorkplanPolicySave } from "@/Redux/Action/workplanAction";

export const AddPolicyTo = memo(
  ({
    policy,
    previewMode = false,
    altDesign = false,
    selectedCity=[],
    stateSelectedRegion=[],
    stateSelectedSite=[],
    selectedZone=[],
  }) => {
    const dispatch = useDispatch();
    const { containerGroupOptions } = useSelector(
      (state) => state.workplanReducer
    );
    const [containerCities, setContainerCities] = useState([]);
    const [containerZones, setContainerZones] = useState([]);
    const [containerGroup, setContainerGroup] = useState([]);
    const [containerRegion, setContainerRegion] = useState([]);
    const [containerSite, setContainerSite] = useState([]);
    const [containers, setContainers] = useState([]);

    useEffect(() => {
      if (policy) {
        setContainerGroup(policy?.container_groups);
        setContainerCities(policy?.cities);
        setContainerZones(policy?.zones);
        setContainerRegion(policy?.regions);
        setContainerSite(policy?.sites);
        setContainers(policy?.containers);
      }
    }, [policy]);

    const { allContainersLimited: allContainers } = useSelector(
      (state) => state.containerReducer
    );
    const { Sites } = useSelector((state) => state.siteReducer);
    const { Region } = useSelector((state) => state.regionReducer);
    const { Cities } = useSelector((state) => state.cityReducer);
    const { Zones } = useSelector((state) => state.zoneReducer);

    const [anchorEl, setAnchorEl] = React.useState(null);
    console.log("previewMode", previewMode);

    const open = Boolean(anchorEl);

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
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
        >
          <path
            d="M3.55263 7.2H1.97368V12.8H3.55263V7.2ZM8.28947 7.2H6.71053V12.8H8.28947V7.2ZM15 14.4H0V16H15V14.4ZM13.0263 7.2H11.4474V12.8H13.0263V7.2ZM7.5 1.808L11.6132 4H3.38684L7.5 1.808ZM7.5 0L0 4V5.6H15V4L7.5 0Z"
            fill={color}
          />
        </svg>
      );
    };

    const menuItems = [
      {
        name: "Container",
        options:
          allContainers &&
          allContainers.map((d) => ({ ...d, name: d?.container_name })),
        selected: containers ?? [],
      },
      {
        name: "Container Group",
        options: containerGroupOptions,
        selected: containerGroup ?? [],
      },
      {
        name: "Container City",
        options: Cities
          ? Cities.filter((d) =>
              !!selectedCity.length ? selectedCity.includes(d?.name) : true
            )
          : [],
        selected: containerCities ?? [],
      },
      {
        name: "Container Zone",
        options: Zones
          ? Zones.filter((d) =>
              !!selectedZone.length ? selectedZone.includes(d?.name) : true
            )
          : [],
        selected: containerZones ?? [],
      },
      {
        name: "Container Region",
        options: Region
          ? Region.filter((d) =>
              !!stateSelectedRegion.length
                ? stateSelectedRegion?.includes(d?.name)
                : true
            )
          : [],
        selected: containerRegion ?? [],
      },
      {
        name: "Container Site",
        options: Sites
          ? Sites.filter((d) =>
              !!stateSelectedSite.length ? stateSelectedSite.includes(d?.name) : true
            )
          : [],
        selected: containerSite ?? [],
      },
    ];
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
            sx={{ padding: "3px 10px" }}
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
                Apply Policy to..
              </Typography>
              <StyledButton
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
                  Select Group
                </Typography>
              </StyledButton>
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
                Apply Policy to..
              </Typography>
            </StyledButton>
          </Box>
        )}
        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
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
            },
          }}
        >
          {menuItems.map((menuData) => {
            return (
              <AnchorPopOver
                title={"Add " + menuData?.name}
                name={menuData?.name}
                selected={menuData?.selected}
                options={menuData?.options}
                handleClickOption={(data) => {
                  handleClose()

                  let finlalPolicy = {
                    ...policy,
                  };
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
                    finlalPolicy["container"] = data;
                  }
                  dispatch(saveWorkplanPolicySave(finlalPolicy,()=>{
                  }));
                }}
              />
            );
          })}
        </Popover>
      </>
    );
  }
);
