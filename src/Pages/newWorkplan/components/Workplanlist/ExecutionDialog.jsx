
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import { Box, Switch, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

function SimpleDialog(props) {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const { onClose, open, title, onConfirm, YesButtonTitle, NoButtonTitle } =
    props;
  const { update_type } = useSelector((state) => state.workplanReducer);
  const handleClose = () => {
    onClose();
  };

  return (
    <Dialog
      PaperProps={{
        sx: {
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        },
      }}
      onClose={handleClose}
      open={open}
    >
      <DialogTitle sx={{borderBottom:'1px solid #e1e1e1'}}>
        {title ?? "Are you sure you want to end the workplan ? "}
      </DialogTitle>
      
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "3px",
            margin: "9px 0px 0px 30px",
          }}
        >
          <Typography sx={{ fontSize: "14px",width:'120px' }}>Graceful Update</Typography>
          <Box>
            <Switch
              checked={update_type === "GRACEFUL"}
              onClick={() =>
                dispatch(
                  setWorkplanAllFilter({
                    update_type:
                    update_type === "GRACEFUL" ? "FORCE" : "GRACEFUL",

                  })
                )
              }
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "3px",
            margin: "3px 0px 0px 30px",
          }}
        >
          <Typography sx={{ fontSize: "14px" ,width:'120px'}}>Force Update</Typography>
          <Box>
            <Switch
              checked={update_type === "FORCE"}
              onClick={() =>
                dispatch(
                  setWorkplanAllFilter({
                    update_type:
                      update_type === "GRACEFUL" ? "FORCE" : "GRACEFUL",
                  })
                )
              }
            />
          </Box>
        </Box>
      
      <Box
        minWidth={"300px"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        p={"30px 30px"}
      >
        <Button variant="contained" onClick={onConfirm}>
          <Typography fontSize={"14px"} textTransform={"capitalize"}>
            {" "}
            {translate(YesButtonTitle)}
          </Typography>
        </Button>
        <Button variant="outlined" onClick={handleClose} color="error">
          <Typography fontSize={"14px"} textTransform={"capitalize"}>
            {" "}
            {translate(NoButtonTitle)}
          </Typography>
        </Button>
      </Box>
    </Dialog>
  );
}

export default function ExecutionDialog({
  open,
  onClose,
  onConfirm,
  title,
  YesButtonTitle = "Confirm",
  NoButtonTitle = "Decline",
}) {
  return (
    <div>
      <SimpleDialog
        open={open}
        onClose={onClose}
        onConfirm={onConfirm}
        title={title}
        YesButtonTitle={YesButtonTitle}
        NoButtonTitle={NoButtonTitle}
      />
    </div>
  );
}
