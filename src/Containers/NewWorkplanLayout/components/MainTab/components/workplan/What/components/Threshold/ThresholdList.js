import {
  Box,
  Divider,
  Typography as MuiTypography,
  Typography,
  styled
} from "@mui/material";
import React, { useEffect, useState } from "react";

import {
  getAllContainersCount
} from "@/API/Container/Container";
import {
  setWorkplanAllFilter
} from "@/Redux/Action/workplanAction";
import { useDispatch, useSelector } from "react-redux";
import greenClipboardSvg from "../../../../../../../../../assets/images/green-clipboard.svg";
import greenDustbinSvg from "../../../../../../../../../assets/images/green-dustbin.svg";
import greenEditSvg from "../../../../../../../../../assets/images/green-edit.svg";
import greenEyeSvg from "../../../../../../../../../assets/images/green-eye.svg";
import whiteEyeSvg from "../../../../../../../../../assets/images/light-eye.svg";
import whiteClipboardSvg from "../../../../../../../../../assets/images/white-clipboard.svg";
import whiteDustbinsSvg from "../../../../../../../../../assets/images/white-dustbins.svg";
import whitePencilSvg from "../../../../../../../../../assets/images/white-pencil.svg";
import CustomDialog from "@/Components/CustomDialog";
const StyledBox = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer",
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
}));
const ThresholdList = ({
  handleReset,
  setMode,
  setActiveTab,
  thAction,
  setThAction,
}) => {
  const dispatch = useDispatch();
  const {
    previewMode,
    thresholdList,
    selectedThresholdList,
    containerGroupOptions,
    allSelectedRuleList,
    target,
  } = useSelector((state) => state.workplanReducer);

  const handleSelectThreshold = (threshold, type = null) => {
    console.log("tthold", threshold, type);
    setThAction(type);
    dispatch(
      setWorkplanAllFilter({
        threshold: threshold,

        selectedRuleList: threshold?.rules.map((el) => (el?.id ? el?.id : el)),

      })
    );
    if (type) {
      setMode("add");
    } else {
      setMode("view");
    }
  };



  const handleAddThresholdToWorkplan = (data) => {
    dispatch(
      setWorkplanAllFilter({
        selectedThresholdList: [...selectedThresholdList, data],
      })
    );
  };
  const handleRemoveThresholdToWorkplan = (data) => {
    dispatch(
      setWorkplanAllFilter({
        selectedThresholdList: selectedThresholdList.filter(
          (el) => el?.id !== data?.id
        ),
      })
    );
  };

  useEffect(() => {
    if (!!thresholdList.length) {
      let container_ids = [];
      let container_sites_ids = [];
      let container_regions_ids = [];
      let container_groups_ids = [];
      thresholdList.map((threshold) => {
        threshold?.rules.map((rule) => {
          if (rule?.containers && !!rule?.containers.length) {

            container_ids = [...container_ids, ...rule?.containers.map(el => el?.name)]
          }
          if (rule?.container_sites && !!rule?.container_sites.length) {

            container_sites_ids = [...container_sites_ids, ...rule?.container_sites.map(el => el?.value)]

          }
          if (rule?.container_regions && !!rule?.container_regions.length) {

            container_regions_ids = [...container_regions_ids, ...rule?.container_regions.map(el => el?.value)]


          }
          if (rule?.container_groups && !!rule?.container_groups.length) {

            container_groups_ids = [...container_groups_ids, ...rule?.container_groups.map(el => el?.value)]



          }

        });
      });
      console.log('test', container_sites_ids, container_regions_ids, container_groups_ids, container_ids)
      getAllContainersCount(
        {
          site: container_sites_ids.join(','),
          region: container_regions_ids.join(','),
          group: container_groups_ids.join(','),
          container: container_ids.join(',')

        }
      )
        .then(res => {

          dispatch(setWorkplanAllFilter({
            containersCount: res?.data?.container_count,
            target: {
              ...target,
              collectedContainerNumber: [0, res?.data?.container_count ?? 100],
            },
          }))

        })
        .catch((err) => {
          dispatch(
            setWorkplanAllFilter({
              containersCount: 100,
              target: {
                ...target,
                collectedContainerNumber: [0, 100],
              },
            })
          );
        });
    }
  }, [thresholdList]);

  const [openDelete, setOpenDelete] = useState(false);


  const handleClickOpenDelete = (thres) => {
    setOpenDelete(thres);


  };

  const handleCloseDeleteModal = (value) => {
    setOpenDelete(false);
  };

  const handleConfirmDelete = () => {
    dispatch(
      setWorkplanAllFilter({
        thresholdList: thresholdList?.filter((el) => el?.id !== openDelete?.id),
      })
    );
    setOpenDelete(false);


  };

  const handleCreateThreshold = () => {
    setMode("Add");
    setThAction("");
    //remove any rule(waste category) if already used in any collection reason in same wp
    let filteredRuleList = allSelectedRuleList
    if (!!thresholdList.length) {
      thresholdList.map(threshold => {
        if (threshold?.rules && !!threshold?.rules.length) {
          filteredRuleList = filteredRuleList.filter(el => !threshold?.rules.map(d => d?.id).includes(el))

        }
        return threshold
      })
    }
    console.log("filteredRuleList", filteredRuleList)
    dispatch(
      setWorkplanAllFilter({
        threshold: {
          name: `Collection Reason ${thresholdList?.length + 1}`, // required
          threshold_type: "FULL", //FULL / EMPTY / OFFLINE / SINCE_LAST_PICKUP
          thresholdValue: [0, 100],
          since_last_pickup_repeat_type: "WEEK", // "WEEK"/"MONTH"
          since_last_pickup_repeat: 1,
          rules: [],
          id: new Date().getTime().toString() + " " + "new",
          customFullness: false
        },
        selectedRuleList: filteredRuleList
      })
    );
  }

  return (
    <Box className={"test"} sx={{ position: "relative" }}>
      <CustomDialog
        onClose={handleCloseDeleteModal}
        open={openDelete}
        onConfirm={handleConfirmDelete}
        title={"Are you sure you want to delete the collection reason?"} />
      <Box mt={"20px"}>
        <Divider />
        <Box
          m={"10px 0"}
          width={"max-content"}
          sx={{ cursor: "pointer" }}
          padding={"8px 16px 8px 22px"}
          bgcolor={"#FBFAFA"}
          border={"1px solid #DDDDDD"}
          borderRadius={"40px"}
          onClick={() => {
            handleCreateThreshold()
          }}
        >
          <MuiTypography>
            Create your first collection reason {">"}{" "}
          </MuiTypography>
        </Box>

        <Divider />

        <Box pt={"10px"} pl={"20px"} maxHeight={"285px"} overflow={"auto"}>
          {thresholdList &&
            thresholdList?.map((threshold) => (
              <SingleThreshold
                key={threshold?.id}
                threshold={threshold}
                handleSelectThreshold={handleSelectThreshold}
                selectedThresholdList={selectedThresholdList}
                handleDeleteThreshold={handleClickOpenDelete}
                handleAddThresholdToWorkplan={handleAddThresholdToWorkplan}
                handleRemoveThresholdToWorkplan={
                  handleRemoveThresholdToWorkplan
                }
              />
            ))}

          {/* <MuiTypography fontSize={'12px'}>Description of what <br /> is the functionality of threshold </MuiTypography> */}
        </Box>
      </Box>

      {/* <Box sx={{ position: 'absolute', bottom: '2.6rem', left: '1rem' }}>
        {!previewMode && <BackButton onClick={() => setActiveTab('when')} />}
      </Box> */}
    </Box>
  );
};

export const SingleThreshold = ({
  threshold,
  handleSelectThreshold,
  selectedThresholdList,
  edit = true,
  key,
  handleDeleteThreshold,
  handleAddThresholdToWorkplan,
  handleRemoveThresholdToWorkplan,
}) => {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mouseOver, setMouseOver] = React.useState(false);
  const [hover, setHover] = React.useState("");

  const dispatch = useDispatch();
  const handleClick = (event) => {
    event.stopPropagation();

    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? "transition-popper" : undefined;
  const handleClose = () => {
    setOpen(false);
  };

  const checkifSelected = (threshold) =>
    selectedThresholdList.find((el) => el === threshold?.id);

  return (
    <div key={key}>
      <Box
        width={"100%"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        p={"16px 0"}
        borderBottom={"1px solid #E2E2E2"}
        key={threshold?.id}

      // onClick={(e) => {
      //   e.stopPropagation();
      //   handleSelectThreshold(threshold);
      // }}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          gap={"12px"}
          sx={{
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "18.72px",
            height: "40px",
            borderRadius: "40px",
            cursor: "pointer",
            padding: "8px 17px 8px 20px",
            border: checkifSelected(threshold)
              ? (theme) => `1px solid ${theme.palette.success.main}`
              : `1px solid black`,
            color: checkifSelected(threshold) ? "success.main" : "black",
          }}
          onMouseOver={() => setMouseOver(true)}
          onMouseLeave={() => setMouseOver(open ? true : false)}
        >
          <Typography>{threshold?.name}</Typography>
          <Box
            sx={{
              display: mouseOver && edit ? "flex" : "none",
              alignItems: "center",
              gap: "7px",
            }}
          >
            <img
              src={hover === "eye" ? greenEyeSvg : whiteEyeSvg}
              alt="eye"
              onMouseOver={() => setHover("eye")}
              onMouseLeave={() => setHover("")}
              onClick={() => handleSelectThreshold(threshold, "view")}
            />
            <img
              src={hover === "edit" ? greenEditSvg : whitePencilSvg}
              alt="eye"
              onClick={() => handleSelectThreshold(threshold, "edit")}
              onMouseOver={() => setHover("edit")}
              onMouseLeave={() => setHover("")}
            />
            <img
              src={
                hover === "clipboard" ? greenClipboardSvg : whiteClipboardSvg
              }
              alt="eye"
              onMouseOver={() => setHover("clipboard")}
              onMouseLeave={() => setHover("")}
              onClick={() => handleSelectThreshold(threshold, "duplicate")}
            />
            <img
              src={hover === "delete" ? greenDustbinSvg : whiteDustbinsSvg}
              alt="dustbin"
              onClick={() => handleDeleteThreshold(threshold)}
              onMouseOver={() => setHover("delete")}
              onMouseLeave={() => setHover("")}
            />
          </Box>
        </Box>
        {/* 
        <ClickAwayListener onClickAway={handleClose}>
          <Box display={"flex"} alignItems={"center"} gap={"5px"}>
            <Typography3 active={checkifSelected(threshold)}>
              {threshold?.name}
            </Typography3>
            <img
              src={dotsSvg}
              alt="dots"
              style={{ marginLeft: "10px" }}
              aria-describedby={id}
              type="button"
              onClick={handleClick}
            />
          </Box>
        </ClickAwayListener> */}
        {/* <Box display={"flex"} gap={"4px"}>
          <IconButton
            sx={{
              border: "1px solid #5E5E5E",
              width: "32px",
              height: "32px",
            }}
            onClick={() => {
              // handleAddThresholdToWorkplan(threshold);
            }}
            disabled={checkifSelected(threshold)}
          >
            <Add />
          </IconButton>
          <IconButton
            onClick={() => {
              handleRemoveThresholdToWorkplan(threshold);
            }}
            sx={{
              border: "1px solid #5E5E5E",
              width: "32px",
              height: "32px",
            }}
            disabled={!checkifSelected(threshold)}
          >
            <Remove />
          </IconButton>
        </Box> */}
      </Box>
      {/* Popper */}
      {/* 
      <Popper
        id={id}
        open={open}
        anchorEl={anchorEl}
        transition
        placement="right"
        style={{
          zIndex: "1800",
          marginLeft: "1rem",
        }}
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Box
              sx={{
                p: 3,
                bgcolor: "background.paper",
                boxShadow: "0px 0px 20px 10px rgba(0, 0, 0, 0.05)",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "1.3rem",
                width: "170px",
              }}
            >
              <StyledBox
                onClick={() => handleSelectThreshold(threshold, "duplicate")}
              >
                {" "}
                <img src={refreshSvg} alt="icon" />{" "}
                <Typography fontSize={"14px"}>Duplicate</Typography>
              </StyledBox>
              <StyledBox
                onClick={() => handleSelectThreshold(threshold, "view")}
              >
                {" "}
                <img src={eyeOutlineSvg} alt="icon" />{" "}
                <Typography fontSize={"14px"}>View</Typography>
              </StyledBox>
              <StyledBox
                onClick={() => handleSelectThreshold(threshold, "edit")}
              >
                {" "}
                <img src={pencilSvg} alt="icon" />{" "}
                <Typography fontSize={"14px"}>Edit</Typography>
              </StyledBox>
              <StyledBox onClick={() => handleDeleteThreshold(threshold)}>
                {" "}
                <img src={deleteSvg} alt="icon" />{" "}
                <Typography fontSize={"14px"}>Delete</Typography>
              </StyledBox>
            </Box>
          </Fade>
        )}
      </Popper> */}
    </div>
  );
};

export default ThresholdList;
