import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  FormControlLabel,
  LinearProgress,
  Pagination,
  PaginationItem,
  Radio,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  styled,
  TextField,
  Fade,
  IconButton,
  ClickAwayListener,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import ShareIcon from "@mui/icons-material/Share";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import {
  compareWorkplan,
  onGetDetailedWorkplan,
  onGetSummaryWorkplan,
  onSaveNote,
  setWorkplanAllFilter,
} from "../../../../Redux/Action/workplanAction";

import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import NoteAddIcon from '@mui/icons-material/NoteAdd';

import { isNumber } from "lodash";
import EditIcon from "@mui/icons-material/Edit";

import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";

import { Popper } from "@mui/material";
import { borderRadius } from "@mui/system";

import axios1, { API } from '../../../../axiosConfig1'
import { translate } from "@/helpers/common";
import { ToastContainer, toast } from 'react-toastify';
import Share from './Share';

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: "uppercase",
  fontSize: "12px",
  fontWeight: 600,
}));
const StyledBox = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  borderRadius: "50%",
  width: "40px",
  height: "40px",
  border: "1px solid #BFC0CC",
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey4.main,
  fontSize: "14px",
}));
const StyledFormControlLabel = styled((props) => {
  const { ...other } = props;
  return <FormControlLabel {...other} />;
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));


function WorkpanReportList({ setWorkplanMode }) {
  const dispatch = useDispatch();
  const {
    compareWorkplan: { compareWorkplanList, totalCount },
  } = useSelector((state) => state.workplanReducer);
  const [loading, setLoading] = React.useState(false);
  const [pendingTask, setPendingTask] = React.useState(null)

  const generateDoc = async (data) => {
    setLoading(true)
    console.log('summary data', data)
    const link = document.createElement('a');
    link.target = '_blank';
    link.download = 'report_' + new Date().getTime();


    await axios1
      .get(`api/work_plan/report/summery/${data?.WORK_PLAN_ID}/download`,
        {
          params: {
            occurence_from: data?.EXECUTION_DATE,
            occurence_to: data?.EXECUTION_DATE,
          }
        }
      )
      .then((res) => {
        setPendingTask(res.data)

        setLoading(false)

      }).catch((err) => {
        console.log(err)
        setLoading(false)

      })
      ;
  };
  React.useEffect(() => {
    if (pendingTask) {
      toast.info('Please wait preparing your file.')

      getLinkForPending()
    }
  }, [pendingTask])

  const getLinkForPending = async () => {
    const status = await axios1
      .get(`/api/${pendingTask?.task_id}/status`)
    if (status?.data?.state === 'SUCCESS') {
      setPendingTask(null)
      window.open(API.slice(0, -1) + pendingTask?.path, '_blank');

    } else {
      setTimeout(() => {
        getLinkForPending()
      }, 5000);
    }
  }
  const [page, setPage] = React.useState(1);
  const handleChange = (event, value) => {
    setPage(value);

    dispatch(compareWorkplan(value, 10));
  };

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popper" : undefined;

  const handleClickWorkplan = (data) => {
    dispatch(
      setWorkplanAllFilter({
        executedData: data,
      })
    );
    dispatch(onGetSummaryWorkplan(1, 10, () => { }));
    dispatch(
      onGetDetailedWorkplan(1, 10, () => {
        setWorkplanMode(false);
      })
    );
  };

  const getPercentage = (data) => {
    if (data?.TOTAL_CONTAINER_COUNT && data?.COLLECTED_COUNT) {
      if (data?.COLLECTED_COUNT > 0) {
        return Math.ceil(
          (data?.COLLECTED_COUNT / data?.TOTAL_CONTAINER_COUNT) * 100
        );
      }
      return 0;
    }
    return 0;
  };

  return (
    <Box>
      <TableContainer>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={"medium"}
          key={10}
        >
          <TableHead>
            <TableRow>
              <TableCell>
                <StyledTypo> Workplan Name</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo> Execution date</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo> Scheduled date</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo> ASSIGNED TO</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo> Performance</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo> Trend</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo> Notes</StyledTypo>
              </TableCell>
              <TableCell>
                <StyledTypo> </StyledTypo>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {compareWorkplanList ? (
              compareWorkplanList.map((data) => (
                <TableRow hover role="checkbox" tabIndex={-1}>
                  <TableCell>
                    <StyledTypo1>
                      {" "}
                      {data?.WORK_PLAN_NAME ?? "Workplan 1"}
                    </StyledTypo1>
                  </TableCell>
                  <TableCell>
                    <StyledTypo1>
                      {" "}
                      {moment(data?.EXECUTION_DATE).format("MMM DD YYYY, LT") ??
                        "-"}
                    </StyledTypo1>
                  </TableCell>
                  <TableCell>
                    <StyledTypo1>
                      {" "}
                      {data?.SCHEDULE_DATE ? (moment(data?.SCHEDULE_DATE).format("MMM DD YYYY, LT") ??
                        "-") : '-'}
                    </StyledTypo1>
                  </TableCell>
                  <TableCell>
                    <StyledTypo1>
                      {" "}
                      {(data?.DRIVER?.first_name
                        ? `${data?.DRIVER?.first_name ?? data?.DRIVER?.last_name
                        }`
                        : "-") ?? "DRIVER NAME OR VEHICLE"}{" "}
                    </StyledTypo1>
                  </TableCell>
                  <TableCell>
                    <StyledTypo1>
                      <Box sx={{ color: "#FFC530" }}>
                        <LinearProgress
                          color={
                            getPercentage(data) < 15
                              ? "error"
                              : getPercentage(data) < 90
                                ? "inherit"
                                : "success"
                          }
                          sx={{ height: "12px", borderRadius: "12px" }}
                          variant="determinate"
                          value={getPercentage(data)}
                        />
                      </Box>
                      {getPercentage(data)}%
                    </StyledTypo1>
                  </TableCell>
                  <TableCell>
                    <StyledTypo1>
                      {" "}
                      Missed{" "}
                      {data?.TOTAL_CONTAINER_COUNT - data?.COLLECTED_COUNT}{" "}
                      times
                    </StyledTypo1>
                  </TableCell>
                  <TableCell>
                    <AddNote data={data} setAnchorEl={setAnchorEl} id={id} handleClick={handleClick} open={open} anchorEl={anchorEl} />
                  </TableCell>
                  <TableCell>
                    {" "}
                    {/* <Button
                      onClick={() => handleClickWorkplan(data)}
                      color="info"
                      variant="contained"
                    >
                      <Typography textTransform={"capitalize"}>Show</Typography>
                    </Button> */}
                    <Box sx={{ display: 'flex', alignItems: "center", gap: '10px' }}>
                      <StyledBox
                        onClick={() => handleClickWorkplan(data)}
                      >
                        <VisibilityIcon
                          sx={{ color: "#BFC0CC", fontSize: "2rem" }}
                        />
                      </StyledBox>
                      <StyledBox
                      >
                        {/* <ShareIcon
                          sx={{ color: "#BFC0CC", fontSize: "2rem" }}
                        /> */}
                        <Share reportType={"summary"} data={data} />
                      </StyledBox>
                      <StyledBox
                        onClick={() => generateDoc(data)}
                        disabled={loading || pendingTask}
                      >
                        <DownloadIcon
                          sx={{ color: "#BFC0CC", fontSize: "2rem" }}
                        />
                      </StyledBox>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7}> No workplan report found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Box pt={"50px"} pb={"10px"} pr={'10px'} display={'flex'} justifyContent={'space-between'}>
        <Box>

          <Pagination
            onChange={handleChange}
            renderItem={(params) => <PaginationItem {...params} size="small" />}
            color="primary"
            count={Math.ceil(totalCount / 10)}
          />
        </Box>
        {/* <Box display={'flex'} alignItems={'center'} gap={'10px'}>
          <Button variant={'contained'} color="inherit" endIcon={<DownloadIcon />} >Download</Button>
          <Button variant={'contained'} color="success" endIcon={<ShareIcon />} >Share</Button>
        </Box> */}

      </Box>
    </Box>
  );
}

const AddNote = ({ setAnchorEl, id, handleClick, open, anchorEl, data }) => {
  const dispatch = useDispatch()
  const [note, setNote] = useState('')

  useEffect(() => {
    if (data?.NOTES && !!data?.NOTES.length) {
      setNote(data?.NOTES)
    } else {
      setNote("")
    }
  }, [data])


  const handleAway = (e) => {
    if (e && ((e.target && e.target.id === 'note') || e.target.localName === 'body')) {

      return
    }
    setAnchorEl(null)
  }

  const handleSave = () => {
    dispatch(onSaveNote({ executedData: data, note }))
  }
  return (
    <Box
      sx={{ color: (theme) => theme.palette.success.main }}
      key={data?.WORK_PLAN_SCHEDULE_ID}
    >
      <button
        type="button"
        id="note"
        onClick={handleClick}
        style={{
          padding: ".7rem 1rem",
          outline: "none",
          border: "none",
          backgroundColor: "#BFC0CC",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: 'space-between',
          gap: "1rem",
          borderRadius: "10px",
        }}
      >
        <>
          {console.log('executedData', data, data?.NOTES && !!data?.NOTES.length)}
          <span>{data?.NOTES && !!data?.NOTES.length ? 'See Note' : 'Add Note'}</span>{" "}
          <EditIcon sx={{ fontSize: "18px" }} />
        </>

        {/* MAKE IT FUNCTIONAL WHEN BE READ */}
        {/* <>
      <span>See Note</span>{" "}
      <NoteAddIcon sx={{ fontSize: "18px" }} />
      </> */}


      </button>
      <ClickAwayListener onClickAway={handleAway}>

        <Popper id={data?.WORK_PLAN_SCHEDULE_ID} open={open} anchorEl={anchorEl} transition>
          {({ TransitionProps }) => (

            <Fade {...TransitionProps} timeout={350}>
              <Box>

                <Card
                  style={{ boxShadow: '0px 0px 50px rgba(82, 63, 105, 0.15)' }}
                >
                  <Box p={'10px 15px'}>

                    <TextField
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      autoFocus
                      multiline
                      placeholder={'Write your note here and then press save.'}
                      sx={{ border: 'none', "& fieldset": { border: 'none' }, fontSize: '12px' }}
                      minRows={5}
                      InputProps={{
                        disableUnderline: true, // <== added this
                      }}
                    />

                    <Box
                      sx={{
                        textAlign: "end",
                        margin: "5px",
                      }}
                    >
                      <IconButton
                        onClick={handleSave}
                      >

                        <SaveIcon

                          sx={{ marginRight: "5px", cursor: "pointer" }}
                        />
                      </IconButton>
                      <IconButton>
                        <CloseIcon
                          onClick={() => setAnchorEl(false)}
                        />
                      </IconButton>
                    </Box>
                  </Box>
                </Card>

              </Box>

            </Fade>

          )}
        </Popper>
      </ClickAwayListener>

    </Box>
  )
}

export default WorkpanReportList;
