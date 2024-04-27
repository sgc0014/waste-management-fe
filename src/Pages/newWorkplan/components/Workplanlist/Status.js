import { Box, IconButton, Popover, Typography } from "@mui/material";
import moment from "moment";
import { useSelector } from "react-redux";
import { MoreVert } from "@mui/icons-material";
import { useState } from "react";
import del from "@/assets/images/del.svg";
import exec from "@/assets/images/exec.svg";
import view from "@/assets/images/view.svg";
import {
  deactivateWorkplanSave,
  executeWorkplanSave,
  setWorkplanAllFilter,
  workplanDashboardDelete
} from "@/Redux/Action/workplanAction";
import CustomDialog from "@/Components/CustomDialog";
import { CheckIsItAccessible } from "@/Helper";
import { translate } from "@/helpers/common";


export const Status = ({ workplan, dispatch, handleViewSelectWorkplan }) => {
  const [pieGrEl, setAnchorpieGrEl] = useState(null);


  const { AuthData } = useSelector((state) => state.authReducer);
  const { ruleList, workplanType } = useSelector((state) => state.workplanReducer);
  const pieOpen = Boolean(pieGrEl);

  const handlePieClose = (e) => {
    e?.stopPropagation()

    setAnchorpieGrEl(null);
  };

  const [openExecute, setOpenExecute] = useState(false);
  const [openDeactivate, setOpenDeactivate] = useState(false);

  const handleClickOpenExecute = (workplan) => {
    setOpenExecute(workplan);
    setAnchorpieGrEl(null);

  };

  const handleClickOpenDeactivate = (workplan) => {
    setOpenDeactivate(workplan);
    setAnchorpieGrEl(null);

  };

  const handleCloseExecuteModal = (e) => {
    e?.stopPropagation()

    setOpenExecute(false);
  };
  const handleCloseDeactivateModal = (e) => {
    e?.stopPropagation()

    setOpenDeactivate(false);

  };

  const handleConfirmExecute = () => {
    dispatch(executeWorkplanSave(workplan));
    setOpenExecute(false);

  };
  const handleConfirmDeactivate = () => {
    dispatch(deactivateWorkplanSave(workplan));
    setOpenDeactivate(false);

  };

  const [openDelete, setOpenDelete] = useState(false);

  const handleClickOpenDelete = (workplan) => {
    setOpenDelete(workplan);
    setAnchorpieGrEl(null);


  };

  const handleCloseDeleteModal = (value) => {
    setOpenDelete(false);
  };

  const handleConfirmDelete = () => {
    dispatch(workplanDashboardDelete(workplan?.id));
    setOpenDelete(false);


  };



  return (
    <>
     <CustomDialog
          onClose={handleCloseExecuteModal}
          open={openExecute}
          onConfirm={handleConfirmExecute}
          title={translate("Are you sure you want to execute the workplan?")} />
        <CustomDialog
          onClose={handleCloseDeactivateModal}
          open={openDeactivate}
          onConfirm={handleConfirmDeactivate}
          title={workplan?.status === 'DEACTIVATED' ? translate("Are you sure you want to activate the workplan?") : translate("Are you sure you want to deactivate the workplan?")} />
        {console.log("openDelete", openDelete)}
        <CustomDialog
          onClose={handleCloseDeleteModal}
          open={openDelete}
          onConfirm={handleConfirmDelete}
          title={translate("Are you sure you want to delete the workplan?")} />
        <Box
          p={"10px"}
          borderRadius={"20px"}
          sx={{
            border: (theme) => `1px solid ${workplanType.find(el => el?.value === workplan?.status)?.color ?? theme.palette.success.main}`,
            borderRadius: "6px",
            color: (theme) => `${workplanType.find(el => el?.value === workplan?.status)?.color ?? theme.palette.success.main}`,
            textAlign: "center",
            direction:  localStorage.getItem('language') === 'he'
            ? 'rtl'
            : 'ltr'
          }}
          width={"111px"}
        >
          {translate(workplan?.status) ?? translate("INACTIVE")}
        </Box>
        <IconButton onClick={(event) => {
          event.stopPropagation()

          setAnchorpieGrEl(event.currentTarget)
        }}>
          <MoreVert size="small" />
        </IconButton>

      <Popover
        open={pieOpen}
        anchorEl={pieGrEl}
        onClose={handlePieClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          style: {
            boxShadow: "0px 3px 6px 0px #00000029",
            borderRadius: "5px",
            width: "130px",
            direction:  localStorage.getItem('language') === 'he'
            ? 'rtl'
            : 'ltr'
          },
        }}
      >
        <Box display={"flex"} flexDirection={"column"}>
          <Box
            display={"flex"}
            flexDirection={"column"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 10px"}
          >
            {CheckIsItAccessible("view", "workplan") && <Box
              sx={{ cursor: "pointer" }}
              onClick={(e) => {
                e?.stopPropagation()

                handleViewSelectWorkplan(workplan, false);
                handlePieClose();
              }}
              display="flex"
              width={"100%"}
              gap={"5px"}
              cursor="pointer"
              alignItems={"center"}
            >
              <img
                style={{ width: "18px", height: "12px" }}
                src={view}
                alt="view" />
              <Typography style={{ color: "#707070" }} fontSize="12px">
                {translate('View')}
              </Typography>
            </Box>}
            {CheckIsItAccessible("edit", "workplan") && <Box
              sx={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation()

                handleViewSelectWorkplan(workplan, true);
              }}
              display="flex"
              width={"100%"}
              gap={"5px"}
              cursor="pointer"
              alignItems={"center"}
            >
              <img
                style={{ width: "18px", height: "12px" }}
                src={view}
                alt="view" />
              <Typography style={{ color: "#707070" }} fontSize="12px">
                
                {translate('Edit')}

              </Typography>
            </Box>}

            {!AuthData?.userDetails?.role.includes('Support') && (!workplan?.end_date || moment(workplan?.end_date).isAfter(moment().format('YYYY-MM-DD'))) && <Box
              sx={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation()
                handleClickOpenExecute(workplan);
              }}
              display="flex"
              width={"100%"}
              gap={"5px"}
              cursor="pointer"
              alignItems={"center"}
            >
              <img
                style={{ width: "18px", height: "12px" }}
                src={exec}
                alt="view" />
              <Typography style={{ color: "#707070" }} fontSize="12px">
                
                {translate('Execute')}

              </Typography>
            </Box>}
            {!AuthData?.userDetails?.role.includes('Support') && <Box
              sx={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation()
                handleClickOpenDeactivate(workplan);
              }}
              display="flex"
              width={"100%"}
              gap={"5px"}
              cursor="pointer"
              alignItems={"center"}
            >
              <img
                style={{ width: "18px", height: "12px" }}
                src={exec}
                alt="view" />
              <Typography style={{ color: "#707070" }} fontSize="12px">
                {workplan?.status === 'DEACTIVATED' ? translate('Activate') : translate('Deactivate')}
              </Typography>
            </Box>}
            {CheckIsItAccessible("delete", "workplan") &&
              <Box
                sx={{ cursor: "pointer" }}
                onClick={(e) => {
                  console.log("12134");
                  e.stopPropagation()

                  handleClickOpenDelete(workplan);
                }}
                display="flex"
                width={"100%"}
                gap={"5px"}
                cursor="pointer"
                alignItems={"center"}
              >
                <img
                  style={{ width: "18px", height: "12px" }}
                  src={del}
                  alt="view" />
                <Typography style={{ color: "#707070" }} fontSize="12px">
                  
                {translate('Delete')}

                </Typography>
              </Box>
            }
          </Box>
        </Box>
      </Popover >
    </>
  );
};
