import { Popover, Typography } from "@mui/material";
import { Box } from "@mui/system";
import React, { memo, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { StyledButton } from "./SinglePolicy";
import { AnchorPopOver } from "./AnchorPopOver";
import { saveWorkplanPolicySave } from "@/Redux/Action/workplanAction";

export const AddPolicyTo = memo(({ policy, previewMode = false }) => {
  const dispatch = useDispatch();
  const { containerGroupOptions } = useSelector(
    (state) => state.workplanReducer
  );
  const [containerGroup, setContainerGroup] = useState([]);
  const [containerRegion, setContainerRegion] = useState([]);
  const [containerSite, setContainerSite] = useState([]);
  const [containers, setContainers] = useState([]);

  useEffect(() => {
    if (policy) {
      setContainerGroup(policy?.container_groups);
      setContainerRegion(policy?.container_regions);
      setContainerSite(policy?.container_sites);
      setContainers(policy?.containers);
    }
  }, [policy]);

  const { allContainers } = useSelector((state) => state.containerReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);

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
      name: "Container Region",
      options: Region
        ? Region.map((el) => ({
            name: el?.name,
            id: el?.id,
          }))
        : [],
      selected: containerRegion ?? [],
    },
    {
      name: "Container Site",
      options: Sites
        ? Sites.map((el) => ({
            name: el?.name,
            id: el?.id,
          }))
        : [],
      selected: containerSite ?? [],
    },
  ];
  return (
    <>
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
                let finlalPolicy = {
                  ...policy,
                };
                if (menuData?.name?.includes("Group")) {
                  setContainerGroup(data);
                  finlalPolicy["container_groups"] = data;
                } else if (menuData?.name?.includes("Region")) {
                  setContainerRegion(data);
                  finlalPolicy["container_regions"] = data;
                } else if (menuData?.name?.includes("Site")) {
                  setContainerSite(data);
                  finlalPolicy["container_sites"] = data;
                } else {
                  finlalPolicy["container"] = data;

                }
                dispatch(saveWorkplanPolicySave(finlalPolicy));
              }}
            />
          );
        })}
      </Popover>
    </>
  );
});
