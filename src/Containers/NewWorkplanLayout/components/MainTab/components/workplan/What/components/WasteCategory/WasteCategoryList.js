import {
  ClickAwayListener,
  Divider,
  IconButton,
  Typography as MuiTypography,
  Typography,
  styled,
  Box,
  TextField,
  InputAdornment,
} from "@mui/material";
import Popper from "@mui/material/Popper";
import Fade from "@mui/material/Fade";
import ResetButton from "../../../../ResetButton";
import { Add, ChevronLeft, ChevronRight, Remove, Search } from "@mui/icons-material";
import dotsSvg from "../../../../../../../../../assets/images/dots-vertical.svg";
import React, { useEffect, useState } from "react";
import refreshSvg from "../../../../../../../../../assets/images/refresh.svg";
import pencilSvg from "../../../../../../../../../assets/images/pencil-outline.svg";
import deleteSvg from "../../../../../../../../../assets/images/delete-outline.svg";
import clipboardSvg from "../../../../../../../../../assets/images/clipboard.svg";
import eyeOutlineSvg from "../../../../../../../../../assets/images/eye-outline.svg";
import eyeGreenSvg from "../../../../../../../../../assets/images/eyeGreen.svg";
import whiteDustbinsSvg from "../../../../../../../../../assets/images/white-dustbins.svg";
import whiteClipboardSvg from "../../../../../../../../../assets/images/white-clipboard.svg";
import whitePencilSvg from "../../../../../../../../../assets/images/white-pencil.svg";
import greenEyeSvg from "../../../../../../../../../assets/images/green-eye.svg";
import whiteEyeSvg from "../../../../../../../../../assets/images/light-eye.svg";
import greenDustbinSvg from "../../../../../../../../../assets/images/green-dustbin.svg";
import greenClipboardSvg from "../../../../../../../../../assets/images/green-clipboard.svg";
import greenEditSvg from "../../../../../../../../../assets/images/green-edit.svg";

import { BackButton } from "@/Components/Buttons";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteWorkplanRuleDelete,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { translate } from "@/helpers/common";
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

const Typography3 = styled(
  MuiTypography,
  {}
)(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "18.72px",
  height: "40px",
  borderRadius: "40px",
  padding: "8px 17px 8px 20px",
  border: active
    ? `1px solid ${theme.palette.success.main}`
    : `1px solid black`,
  color: active ? theme.palette.success.main : "black",
}));
const WasteCategoryList = ({
  handleReset,
  setMode,
  setActiveTab,
  setNameMode,
}) => {
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [filtered, setfiltered] = useState([]);
  const [openDelete, setOpenDelete] = useState(false);


  const { allSelectedRuleList, ruleList } = useSelector(
    (state) => state.workplanReducer
  );

  const handleAddRule = (data) => {
    dispatch(
      setWorkplanAllFilter({
        allSelectedRuleList: [...allSelectedRuleList, data?.id],
      })
    );
  };
  const handleRemoveRule = (data) => {
    dispatch(
      setWorkplanAllFilter({
        allSelectedRuleList: allSelectedRuleList?.filter((el) => el !== data?.id),
      })
    );
  };

  useEffect(() => {
    if (ruleList) {
      setfiltered(
        ruleList.filter((el) =>
          el?.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    } else {
      setfiltered([]);
    }
  }, [search,]);

  const handleClickOpenDelete = (workplan) => {
    setOpenDelete(workplan);


  };

  const handleCloseDeleteModal = (value) => {
    setOpenDelete(false);
  };

  const handleConfirmDelete = () => {
    dispatch(deleteWorkplanRuleDelete(openDelete?.id));
    setOpenDelete(false);


  };
  return (
    <Box className={"test"} sx={{ position: "relative" }}>
      <CustomDialog
        onClose={handleCloseDeleteModal}
        open={openDelete}
        onConfirm={handleConfirmDelete}
        title={"Are you sure you want to delete the waste category?"} />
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
            setMode("Add");
            dispatch(
              setWorkplanAllFilter({
                newRule: {
                  containers: [],
                  name: "",
                  regular_bin_vehicles: [],
                  larger_container_vehicles: [],
                  container_groups: [],
                  container_sites: [],

                  container_regions: [],

                  type: "new",
                },
              })
            );
          }}
        >
          <Typography sx={{ whiteSpace: "noWrap" }}>
            {translate("Create New Waste Category List")} {">"}{" "}
          </Typography>
        </Box>

        <Divider />
        <Box pb={"10px"} display={'flex'} alignItems={'center'} justifyContent={'space-between'} >
          <MuiTypography
            sx={{
              whiteSpace: "noWrap",
              marginTop: "18px",
              marginLeft: "7px",
              fontWeight: 500,
            }}
          >
            {translate("Select Waste Category List")}(
            {allSelectedRuleList && allSelectedRuleList?.length})
          </MuiTypography>

          <Box  >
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
                  borderRadius: "40px",
                },
              }}
              placeholder={translate("Search")}
            />
          </Box>
        </Box>

        <Box pt={"10px"} pl={"10px"} maxHeight={"228px"} overflow={"auto"}>
          {filtered &&
            filtered?.map((rule) => (
              <SingleWasteCategory
                edit={true}
                key={rule?.id}
                rule={rule}
                setMode={setMode}
                selectedRuleList={allSelectedRuleList}
                handleAddRule={handleAddRule}
                handleRemoveRule={handleRemoveRule}
                setNameMode={setNameMode}
                handleClickOpenDelete={handleClickOpenDelete}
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

export const SingleWasteCategory = ({
  edit = true,
  rule,
  setMode,

  selectedRuleList,
  key,

  handleAddRule,
  handleRemoveRule,
  setNameMode,
  handleClickOpenDelete
}) => {
  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mouseOver, setMouseOver] = React.useState(false);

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
    selectedRuleList?.find((el) => el === threshold?.id);

  const ruleInfo = [
    { label: "container", value: rule?.containers },
    {
      label: "container groups",
      value: rule?.container_groups,
    },
    { label: "container regions", value: rule?.container_regions },
    { label: "container sites", value: rule?.container_sites },
    { label: "regular bin vehicles", value: rule?.regular_bin_vehicles },
    { label: "larger container vehicles", value: rule?.regular_bin_vehicles },
  ];

  const [hover, setHover] = React.useState("");
  return (
    <div key={key}>
      <Box
        width={"100%"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        p={"16px 0"}
        borderBottom={"1px solid #E2E2E2"}
        key={rule?.id}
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
            border: checkifSelected(rule)
              ? (theme) => `1px solid ${theme.palette.success.main}`
              : `1px solid black`,
            color: checkifSelected(rule) ? "success.main" : "black",
          }}
          onMouseOver={() => setMouseOver(true)}
          onMouseLeave={() => setMouseOver(open ? true : false)}
        >
          <Typography>{rule?.name}</Typography>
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
              onClick={handleClick}
              onMouseOver={() => setHover("eye")}
              onMouseLeave={() => setHover("")}
            />
            <img
              src={hover === "edit" ? greenEditSvg : whitePencilSvg}
              alt="eye"
              onClick={() => {
                dispatch(
                  setWorkplanAllFilter({
                    newRule: rule,
                  })
                );
                setMode("create");
                setNameMode("saved");
              }}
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
            />
            <img
              src={hover === "delete" ? greenDustbinSvg : whiteDustbinsSvg}
              alt="dustbin"
              onClick={() => {
                handleClickOpenDelete(rule)
              }}
              onMouseOver={() => setHover("delete")}
              onMouseLeave={() => setHover("")}
            />
          </Box>
        </Box>
        <Box sx={{ width: "330px", overflowX: "auto" }}>
          <Typography
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <ChevronLeft sx={{ marginRight: "5px" }} />

            <Box
              sx={{
                display: "inline-block",
                width: "330px",
                overflowX: "auto",
              }}
            >
              {ruleInfo
                ?.filter((el) => el?.value?.length > 0)
                .map((el) => {
                  return (
                    <span>
                      {el?.value?.length} {el?.label}{" "}
                    </span>
                  );
                })}
            </Box>
            {/* {ruleInfo?.containers?.length > 0 &&
              `${ruleInfo?.containers?.length}  container`}

            {ruleInfo?.container_groups?.length > 0 &&
              ` ${ruleInfo?.containers_groups?.length}  groups`}
            {ruleInfo?.container_sites?.length > 0 &&
              ` ${ruleInfo?.container_sites?.length}  sites `}
            {ruleInfo?.container_regions?.length > 0 &&
              ` ${ruleInfo?.container_regions?.length}  regions `}
            {ruleInfo?.regular_bin_vehicles?.length > 0 &&
              ` ${ruleInfo?.regular_bin_vehicles?.length}  regular bin vehicles `}
            {ruleInfo?.larger_container_vehicles?.length > 0 &&
              ` ${ruleInfo?.larger_container_vehicles?.length}  larger container vechicles `} */}

            <ChevronRight />
          </Typography>
        </Box>

        <Box display={"flex"} gap={"4px"}>
          <IconButton
            sx={{
              border: "1px solid #5E5E5E",
              width: "32px",
              height: "32px",
            }}
            onClick={() => {
              handleAddRule(rule);
            }}
            disabled={checkifSelected(rule)}
          >
            <Add />
          </IconButton>
          <IconButton
            onClick={() => {
              handleRemoveRule(rule);
            }}
            sx={{
              border: "1px solid #5E5E5E",
              width: "32px",
              height: "32px",
            }}
            disabled={!checkifSelected(rule)}
          >
            <Remove />
          </IconButton>
        </Box>
      </Box>
      {/* Popper */}
      <ClickAwayListener onClickAway={handleClose}>
        <Popper
          id={id}
          open={open}
          anchorEl={anchorEl}
          transition
          placement="bottom"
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
                  maxHeight: "400px",
                  overflowY: "auto",

                  "&::-webkit-scrollbar": {
                    width: "4px",
                    height: "54px",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    background: "#B5B5C3",
                    borderRadius: "5px",
                  },
                }}
              >
                <Typography sx={{ fontSize: "13px" }}>
                  {translate("View")} {rule?.name}
                </Typography>

                {ruleInfo
                  ?.filter((el) => el?.value?.length > 0)
                  .map((el) => (
                    <Typography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        {" "}
                        <ChevronLeft />
                        <Typography
                          sx={{ display: "flex", whiteSpace: "noWrap" }}
                        >
                          {el?.value?.length} {el?.label}
                        </Typography>
                        <ChevronRight />
                      </Box>

                      <Box>
                        {el?.value?.map((item) => (
                          <Typography
                            sx={{ color: "#A1A5B7", marginLeft: "1rem" }}
                          >
                            {item?.name}
                          </Typography>
                        ))}
                      </Box>
                    </Typography>
                  ))}
              </Box>
            </Fade>
          )}
        </Popper>
      </ClickAwayListener>
    </div>
  );
};

export default WasteCategoryList;
