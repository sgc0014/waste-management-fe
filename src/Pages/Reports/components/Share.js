import Close from "@mui/icons-material/Close";
import ShareIcon from "@mui/icons-material/Share";
import {
  Box,
  Divider,
  IconButton,
  MenuItem,
  Select,
  TextField,
  styled,
} from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";
import * as React from "react";
import link from "../../../assets/images/link.svg";
import avatar from "../../../assets/images/avatar.svg";
import axios1 from "../../../axiosConfig1";
import { ToastContainer, toast } from "react-toastify";
import { useSelector } from "react-redux";
import moment from "moment";
import { uniq } from "lodash";
import { ArrowRight, KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { filterHeaderByGroupBy } from "@/Helper";
import { useTranslation } from "react-i18next";

const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  flex: "1",
  direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
}));
const Typo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: "12px",
  color: "typo",
}));

function SimpleDialog(props) {
  const { onClose, email, open, setEmail, type, setType, sendData, selected } =
    props;

  const handleClose = () => {
    onClose();
  };
  const { AuthData } = useSelector((state) => state.authReducer);
  const {t:translate} = useTranslation()


  const handleListItemClick = (value) => {
    onClose(value);
  };

  const handleChange = (event) => {
    setType(event.target.value);
  };

  return (
    <Dialog disableScrollLock={true} onClose={handleClose} open={open}>
      <Box
        sx={{
          minWidth: "600px",
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        }}
      >
        <Box
         
          p={"20px 29px"}
          display={"flex"}
          justifyContent={"space-between"}
        >
          <Typography
            textAlign={
              localStorage.getItem("language") === "he" ? "right" : "left"
            }
          >
            {translate("Share")}{" "}
            {!!selected.length ? `(${selected.length})` : ""}{" "}
            {translate("Reports")}
          </Typography>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ background: "#EFF2F5",marginBottom:'13px' }} />
        <Box
          p={"0 34px 29px"}
          display={"flex"}
          flexDirection={"column"}
          gap={"10px"}
        >
          <Typography
            textAlign={
              localStorage.getItem("language") === "he" ? "right" : "left"
            }
          >
            {translate("Share via email")}
          </Typography>
          <Box display={"flex"} gap={"10px"}>
            <StyledTextField
              placeholder={translate("Email")}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              sx={{ flex: "1" }}
            ></StyledTextField>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={type}
              label="Age"
              onChange={handleChange}
            >
              <MenuItem value={"xls"}>{translate("Share as .XLS")}</MenuItem>
              <MenuItem value={"csv"}>{translate("Share as .CSV")}</MenuItem>
              <MenuItem value={"pdf"}>{translate("Share as .Pdf")}</MenuItem>
            </Select>
            <Button
              sx={{
                backgroundColor: "purple",
                color: "white",
                minWidth: "115px",
              }}
              variant={"contained"}
              onClick={()=> sendData()}
            >
              {translate("Share")}
            </Button>
          </Box>
          <Box mb={'10px'}>
            <Divider />
          </Box>
          <Box 
          sx={{cursor:'pointer'}}
              onClick={()=> {
                const lastEmail = localStorage.getItem('lastEmailSent')
                if(lastEmail){
                  setEmail(lastEmail)
                }else{
setEmail(AuthData?.email)
                }
              }}
              display={'flex'} width={'100%'} padding={'10px 0px'}>

          <Box display={'flex'} width={'100%'}>
            <img src={avatar} alt={"avatar"} />
            <Box width={'16px'} height={'16px'} sx={{background:theme => theme.palette.primary.main,transform: localStorage.getItem("language") === "he" ?'translate(10px, 12px)': 'translate(-10px, 7px)'}} display={'inline-flex'} padding={'4px'} borderRadius={'50%'}>

            <img src={link} alt={"link"} />
            </Box>
            <Typography
            textAlign={
              localStorage.getItem("language") === "he" ? "right" : "left"
            }
            fontSize={"small"}
            color="black"
            fontWeight={'500'}
          >
            {translate("Share with you")} <br />{" "}
          </Typography>
          </Box>
          <Box>
            {
              localStorage.getItem("language") === "he" ?
              <KeyboardArrowLeft />
              :
              
              <KeyboardArrowRight />}

          </Box>
          </Box>

      
        </Box>
      </Box>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

export default function Share({
  filterParamsData,
  selected,
  rows,
  headCells,
  allEvents,
  page,
  order,
  sort,
  rowsPerPage,
  detailedReports,
  type: reportType,
  altEvent = false,
  headers = [],
  allowAll = false,
}) {
  const {t:translate} = useTranslation()

  console.log("share modal", page);

  const { dashboardType,workplanMode } = useSelector((state) => state.filterReducer);
  const { group_by } = useSelector((state) => state.filterReducer);

  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [type, setType] = React.useState("csv");

  console.log("altEvent", altEvent, rows);
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setEmail("");
    setOpen(false);
  };
  const sendData = async () => {
    localStorage.setItem('lastEmailSent',email)
    const filterQueryParams = filterParamsData();
    const rowsId =
      !selected.length &&
      !!rows.length &&
      rows.map((el) => (altEvent ? el?.LIFT_ID : el?.EVENT_ID));

    const finalEventId = !!selected.length
      ? selected.reduce((f, s) => `${f?.toLowerCase()}','${s?.toLowerCase()}`)
      : rowsId && !!rowsId.length
      ? rowsId.reduce((f, s) => `${f?.toLowerCase()}','${s?.toLowerCase()}`)
      : undefined;

    let finalHeaders = headers;
    console.log("dashboardType", dashboardType);
    if (reportType === "detailed") {
      // headers = [
      //   "LIFT_ID",
      //   "CITY",
      //   "ZONE",
      //   "LICENSE_PLATE_ID",
      //   "EVENT_START",
      //   "EVENT_END",
      //   "ADDRESS",
      //   "GPS_LOCATION",
      //   "TOTAL_BINS",
      //   "BEGIN_URL",
      //   "MIDDLE_URL",
      //   "END_URL",
      // ]
    } else if (reportType === "summary") {
      // headers = [
      //   "EVENT_START",
      //   "TOTAL_LIFTS",
      //   "TOTAL_BINS",
      //   "POSITION_OPEN",
      //   "POSITION_CLOSE",
      //   "SIZE_240_360",
      //   "SIZE_770_1100",
      //   "COLOR_GREEN",
      //   "COLOR_BLUE",
      //   "COLOR_ORANGE",
      //   "COLOR_UNKNOWN",
      //   "CAPACITY_0",
      //   "CAPACITY_50",
      //   "CAPACITY_100",
      // ]
      if (dashboardType !== "container" && dashboardType !== "weightDisposal") {
        if (group_by?.name?.toLowerCase()?.includes("vehicle")) {
          finalHeaders = ["PLATE_ID", "CITY", ...headers];
        } else {
          finalHeaders = ["CITY", "PLATE_ID", ...headers];
        }
      }
    } else {
      console.log("headers", headers);
      finalHeaders = [
        ...headers.map((el) => {
          if (
            dashboardType !== "container" &&
            dashboardType !== "weightDisposal"
          ) {
            if (el?.includes("EVENT_ID")) {
              return "LIFT_ID";
            }

            if (el?.includes("START_TIME")) {
              return "EVENT_START";
            }
            if (el?.includes("END_TIME")) {
              return "EVENT_END";
            }
          }
          return el;
        }),
      ];
    }
    const finalQuery = {
      ...filterQueryParams,
      event_ids:
        dashboardType !== "container" &&
        reportType !== "summary" &&
        finalEventId &&
        !allEvents
          ? "'" + finalEventId + "'"
          : undefined,
      offset: allEvents
        ? allowAll && type === "csv"
          ? dashboardType === "container"
            ? 9999999999
            : undefined
          : 500
        : rows.length >= 500
        ? 500
        : rows.length,
      type: "email",
      file_format: type,
      email: email,
      page:
        dashboardType === "container"
          ? page
          : reportType === "summary" && !allEvents
          ? page
          : !allEvents
          ? page
          : 1,
      order: dashboardType === "container" ? order.toUpperCase() : order,
      sort,
      columns_headers: uniq(filterHeaderByGroupBy(finalHeaders,group_by)),
      all_event: allEvents ? true : false,
      isHebrew: localStorage.getItem("language")
        ? localStorage.getItem("language") === "he"
          ? true
          : false
        : false,
    };
    console.log(
      "dashboardType",
      dashboardType,
      "reportType",
      reportType,
      allEvents,
      allowAll,
      "finalQuery",
      finalQuery
    );
    if (dashboardType === "input3") {
      axios1
        .post(
          reportType === "detailed"
            ? allEvents && allowAll && type === "csv"
              ? "/api/input3/details_report/mass"
              : "/api/input3/details_report/mass"
            : reportType === "summary"
            ? allEvents && allowAll && type === "csv"
              ? "/api/input3/summary_report/mass"
              : "/api/input3/summary_report/mass"
            : allEvents && allowAll && type === "csv"
            ? "/api/input3/main_report/mass"
            : "/api/input3/main_report/mass",
          {
            ...finalQuery,
          }
        )
        .then((res) => {
          if (
            (reportType === "detailed" || reportType === "summary") &&
            allEvents &&
            allowAll &&
            type === "csv"
          ) {
            toast.success(
              "File being generated. You will receive an email soon."
            );
          } else {
            toast.success("Email sent successfully");
          }

          handleClose();
        });
    } else if (dashboardType === "input4") {
      axios1
        .post(
          reportType === "detailed"
            ? allEvents && allowAll && type === "csv"
              ? "/api/input4/details_report/mass"
              : "/api/input4/details_report/mass"
            : reportType === "summary"
            ? allEvents && allowAll && type === "csv"
              ? "/api/input4/summary_report/mass"
              : "/api/input4/summary_report/mass"
            : allEvents && allowAll && type === "csv"
            ? "/api/input4/main_report/mass"
            : "/api/input4/main_report/mass",
          {
            ...finalQuery,
          }
        )
        .then((res) => {
          if (
            (reportType === "detailed" || reportType === "summary") &&
            allEvents &&
            allowAll &&
            type === "csv"
          ) {
            toast.success(
              "File being generated. You will receive an email soon."
            );
          } else {
            toast.success("Email sent successfully");
          }

          handleClose();
        });
    } else if (dashboardType === "truck") {
      axios1
        .post(
          reportType === "detailed"
            ? allEvents && allowAll
              ? "/api/mass/details_report"
              : "/api/main_report"
            : reportType === "summary"
            ? allEvents && allowAll
              ? "api/summary_report_v2/download"
              : "/api/export_summary_report"
            : "/api/detail_report",
          {
            ...finalQuery,
            all_event: allEvents && allowAll ? true : false,
            zones: reportType === "summary" ? finalQuery?.zone_list : undefined,
            regions: reportType === "summary" ? finalQuery?.region : undefined,
            sites: reportType === "summary" ? finalQuery?.site : undefined,
            plate_ids: filterQueryParams?.plate_id_list,
          }
        )
        .then((res) => {
          if (
            (reportType === "detailed" || reportType === "summary") &&
            allEvents &&
            allowAll &&
            type === "csv"
          ) {
            toast.success(
              "File being generated. You will receive an email soon."
            );
          } else {
            toast.success("Email sent successfully");
          }

          handleClose();
        });
    } else if (dashboardType === "weightDisposal") {
      axios1
        .post(
          reportType === "detailed"
            ? allEvents && allowAll
              ? "/api/truck_weight/detail_report/download"
              : "/api/truck_weight/detail_report/download"
            : reportType === "summary"
            ? allEvents && allowAll
              ? "/api/truck_weight/summary_report/download"
              : "/api/truck_weight/summary_report/download"
            : reportType === "main"
            ? allEvents && allowAll
              ? "/api/truck_weight/main_report/download"
              : "/api/truck_weight/main_report/download"
            : "/api/detail_report",
          {
            ...finalQuery,
            all_event: allEvents && allowAll ? true : false,
          }
        )
        .then((res) => {
          if (
            (reportType === "detailed" || reportType === "summary") &&
            allEvents &&
            allowAll &&
            type === "csv"
          ) {
            toast.success(
              "File being generated. You will receive an email soon."
            );
          } else {
            toast.success("Email sent successfully");
          }

          handleClose();
        });
    } else {
      if(workplanMode){
        axios1
        .post(
          reportType === "detailed" 
         ? allEvents && allowAll && type === "csv"
              ? "/api/container/view_by_wp/details_report/download"
              : "/api/container/view_by_wp/details_report/download"
            : reportType === "main"
            ? allEvents && allowAll && type === "csv"
              ? "/api/container/view_by_wp/main_report/download"
              : "/api/container/view_by_wp/main_report/download"
            : reportType === "summary"
            ? allEvents && allowAll && type === "csv"
              ? "/api/container/view_by_wp/summary_report/download"
              : "/api/container/view_by_wp/summary_report/download"
            : "/api/container/view_by_wp/summary_report/download",
          {
            ...finalQuery,
            all_event: allEvents && allowAll ? true : false,
          }
        )
        .then((res) => {
          if (
            (reportType === "detailed" || reportType === "summary") &&
            allEvents &&
            allowAll &&
            type === "csv"
          ) {
            toast.success(
              "File being generated. You will receive an email soon."
            );
          } else {
            toast.success("Email sent successfully");
          }

          handleClose();
        });
        
        return
      }
      axios1
        .post(
          reportType === "detailed" 
         ? allEvents && allowAll && type === "csv"
              ? "/api/container/container_detail_status_report/download"
              : "/api/container/container_detail_status_report/download"
      
         : reportType === "mainCollection" 
         ? allEvents && allowAll && type === "csv"
              ? "/api/container/main_collection_report/download"
              : "/api/container/main_collection_report/download"
            : reportType === "summaryCity"
            ? allEvents && allowAll && type === "csv"
              ? "/api/container/summary_collection_report/download"
              : "/api/container/summary_collection_report/download"
            : reportType === "summaryWorkplan"
            ? allEvents && allowAll && type === "csv"
              ? "/api/container/detail_collection_report/download"
              : "/api/container/detail_collection_report/download"
            : "/api/container/container_summary_status_report/download",
          {
            ...finalQuery,
            all_event: allEvents && allowAll ? true : false,
          }
        )
        .then((res) => {
          if (
            (reportType === "detailed" || reportType === "summary") &&
            allEvents &&
            allowAll &&
            type === "csv"
          ) {
            toast.success(
              "File being generated. You will receive an email soon."
            );
          } else {
            toast.success("Email sent successfully");
          }

          handleClose();
        });
    }
  };
  return (
    <div>
      <Button
        variant="contained"
        onClick={handleClickOpen}
        endIcon={
          localStorage.getItem("language") !== "he" ? undefined : <ShareIcon />
        }
        startIcon={
          localStorage.getItem("language") !== "he" ? (
            <ShareIcon sx={{ transform: "rotate(180deg)" }} />
          ) : undefined
        }
        sx={{
          ml: "8px",
          mr: localStorage.getItem("language") === "he" ? "8px" : 0,
          gap: "10px",
        }}
      >
        {translate("Share")}
      </Button>
      <SimpleDialog
        selectedValue={email}
        setSelectedValue={setEmail}
        open={open}
        onClose={handleClose}
        type={type}
        setType={setType}
        sendData={sendData}
        email={email}
        setEmail={setEmail}
        selected={selected}
        handleClickOpen={handleClickOpen}
      />
    </div>
  );
}
