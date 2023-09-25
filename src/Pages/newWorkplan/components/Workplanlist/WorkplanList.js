import {
  Box,
  FormControlLabel,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Pagination,
  PaginationItem,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled,
  Button,
} from "@mui/material";

import moment from "moment";
import { useDispatch, useSelector } from "react-redux";

import { CheckIsItAccessible, getWorkplanType } from "@/Helper";
import { Check, Favorite, FavoriteBorder } from "@mui/icons-material";
import { useState } from "react";
import {
  onSelectCurrentWorkplan,
  resetWorkplan,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import FilterAlt from "@mui/icons-material/FilterAlt";
import { translate } from "@/helpers/common";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { Status } from "./Status";
import { useNavigate } from "react-router-dom";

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
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));
const StyledTypo1 = styled((props) => {
  const { active, ...other } = props;
  return <Typography {...other} />;
})(({ theme, active }) => ({
  fontSize: "14px",
  textDecoration: "underline",
}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: "14px",
}));
const StyledFormControlLabel = styled((props) => {
  const { ...other } = props;
  return <FormControlLabel {...other} />;
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));

const Typography5 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: "#B5B5C3",
}));
const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));

function WorkplanList({ handleChange }) {
  const {
    searchWorkplanList: workplanList,
    totalPage,
    page,
    selectedWorkplan,
    ruleList,
  } = useSelector((state) => state.workplanReducer);
  console.log("searchWorkplanList", workplanList);
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate()

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  const [headCells, setHeadCells] = useState([
    {
      id: "name",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Workplan Name"),
      visible: true,
      sortKey: "workplan_name",
    },

    {
      id: "customer",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Customer"),
      visible: CheckIsItAccessible('menu', 'customer'),
      sortKey: "customer",
    },

    {
      id: "city",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("City/Area"),
      visible: true,
      sortKey: "city_area",
    },
    {
      id: "last_executed",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Last Executed"),
      visible: true,
      sortKey: "last_executed",
    },
    {
      id: "status",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Status"),
      visible: true,
      sortKey: "status",
    },
  ]);

  const handleSelect = () => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible: !isAllSelected ? false : true,
        };
      })
    );
  };

  const isAllSelected = headCells?.find((el) => !el?.visible);
  const hideHeader = (selected) => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible:
            head?.id === selected?.id ? !selected?.visible : head?.visible,
        };
      })
    );
  };
  const handleViewSelectWorkplan = (workplan, edit) => {
    console.log("edit", edit, workplan);

    if (edit) {
      dispatch(setWorkplanAllFilter({ FromInteractivePage: false }))


      dispatch(onSelectCurrentWorkplan(workplan, edit));

    } else {
      //select deselect workplan on click
      if (workplan?.id === selectedWorkplan?.id) {
        dispatch(
          setWorkplanAllFilter({ selectedWorkplan: null }))
        dispatch(resetWorkplan())
      } else {
        dispatch(onSelectCurrentWorkplan(workplan, edit));

      }
    }

    // handlePieClose();
  };
  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <div
        className="filter-box"
        style={{ display: "flex", marginRight: "1rem", marginTop: "0rem" }}
      >
        <Button
          type="button"
          className="btn btn-filter"
          onClick={handleClick}
          style={{ width: "64px", marginLeft: "auto" }}
        >
          <FilterAlt />
        </Button>
      </div>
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
            padding: "24px 2px 2px 19px",
            width: "209px",
          },
        }}
      >
        <Box display={"flex"} flexDirection={"column"}>
          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 19px 10px 0"}
          >
            <Button onClick={handleSelect} fullWidth>
              <Typography5>
                {isAllSelected ? translate("Select") : translate("Deselect")}{" "}
                {translate("all")}
              </Typography5>
            </Button>
          </Box>

          {headCells.map((head) => (
            <FormControlLabel
              sx={{
                flexDirection: "row-reverse",
                marginRight: 0,
                marginLeft: "0",
                justifyContent: "space-between",
              }}
              control={
                <StyledCheckbox
                  isActive={head?.visible}
                  checked={head?.visible}
                  onClick={() => hideHeader(head)}
                />
              }
              label={<CheckboxLabel>{head?.label}</CheckboxLabel>}
            />
          ))}
        </Box>
      </Popover>

      <TableContainer sx={{ maxHeight: 350 }}>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={"medium"}
          key={10}
          stickyHeader
        >
          <TableHead>
            <TableRow>
              {headCells
                ?.filter((el) => el.visible)
                .map((head) => (
                  <TableCell style={localStorage.getItem('language') === 'he' ? { textAlign: 'right' } : {}} sortDirection={"asc"}>
                    <StyledTypo> {head?.label}</StyledTypo>
                  </TableCell>
                ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {workplanList &&
              workplanList.map((workplan, i) => (
                <TableRow
                  hover
                  name={'tableRow'}
                  role="checkbox"
                  tabIndex={-1}
                  key={workplan?.id}
                  onClick={(e) => {
                    e?.stopPropagation()

                    console.log('e', e)
                    handleViewSelectWorkplan(workplan, false);
                  }}
                >
                  {headCells
                    ?.filter((el) => el.visible)
                    .map((head) =>
                      head?.id === "name" ? (
                        <TableCell id="name" style={localStorage.getItem('language') === 'he' ? { textAlign: 'right' } : {}}>
                          <Box
                            display="inline-flex"
                            alignItems={"center"}
                            gap={"5px"}
                          >
                            <StyledTypo1
                              color={
                                selectedWorkplan?.id === workplan?.id
                                  ? "success.main"
                                  : "primary"
                              }
                            >
                              {" "}
                              {workplan?.name}
                            </StyledTypo1>
                            {i % 2 === 0 ? (
                              <FavoriteBorder
                                color={
                                  selectedWorkplan?.id !== workplan?.id
                                    ? "primary"
                                    : "success"
                                }
                                sx={{ width: "13px", height: "12px" }}
                              />
                            ) : (
                              <Favorite
                                color={
                                  selectedWorkplan?.id !== workplan?.id
                                    ? "primary"
                                    : "success"
                                }
                                sx={{ width: "13px", height: "12px" }}
                              />
                            )}
                            {selectedWorkplan?.id === workplan?.id && (
                              <Check color="success" size="small" />
                            )}
                          </Box>
                          <Typography
                            sx={{
                              fontSize: "11px",
                              color: "rgba('#7E8299',0.6)",
                            }}
                          >
                            {translate("Created by")}{" "}
                            <span style={{ color: "#7E8299" }}>
                              {workplan?.user?.first_name
                                ? `${workplan?.user?.first_name} ${workplan?.user?.last_name}` ??
                                "-"
                                : ""}
                            </span>
                          </Typography>
                        </TableCell>
                      ) : head?.id === "customer" ? (
                        <TableCell style={localStorage.getItem('language') === 'he' ? { textAlign: 'right' } : {}}>
                          <StyledTypo2>
                            {workplan?.customer?.customer_name ?? "-"}
                          </StyledTypo2>
                        </TableCell>
                      ) : head?.id === "city" ? (
                        <TableCell style={localStorage.getItem('language') === 'he' ? { textAlign: 'right' } : {}}>
                          <StyledTypo2>
                            {" "}
                            {workplan?.cities
                              ? workplan?.cities
                                .map((el) => el?.name)
                                .join(", ")
                              : "-"}
                          </StyledTypo2>
                        </TableCell >
                      ) : head?.id === "last_executed" ? (
                        <TableCell style={localStorage.getItem('language') === 'he' ? { textAlign: 'right' } : {}}>
                          <StyledTypo2>
                            {workplan?.last_executed
                              ? moment(workplan?.last_executed).format(
                                "D MMM YYYY"
                              )
                              : "-"}
                          </StyledTypo2>
                        </TableCell>
                      ) : head?.id === "status" ? (
                        <TableCell style={localStorage.getItem('language') === 'he' ? { textAlign: 'right' } : {}}>
                          <Status
                            workplan={workplan}
                            dispatch={dispatch}
                            handleViewSelectWorkplan={handleViewSelectWorkplan}
                          />
                        </TableCell>
                      ) : (
                        ""
                      )
                    )}
                </TableRow>
              ))}
            {/* <TableRow hover role="checkbox" tabIndex={-1}>
              <TableCell>
                <StyledTypo1> {"Workplan 1"}</StyledTypo1>
                <Typography
                  sx={{ fontSize: "11px", color: "rgba('#7E8299',0.6)" }}
                >
                  {translate("Created by")}{" "}
                  <span style={{ color: "#7E8299" }}>Jonathan</span>
                </Typography>
              </TableCell>
              <TableCell>
                <StyledTypo2>Customer A</StyledTypo2>
              </TableCell>

              <TableCell>
                <StyledTypo2>City Name</StyledTypo2>
              </TableCell>
              <TableCell>
                <StyledTypo2>{moment().format("YYYY-MM-DD")}</StyledTypo2>
              </TableCell>
              <TableCell>
                <Box
                  p={"10px"}
                  borderRadius={"20px"}
                  sx={{
                    border: (theme) =>
                      `1px solid ${theme.palette.success.main}`,
                    borderRadius: "6px",
                    color: "success.main",
                    textAlign: "center",
                  }}
                >
                  {translate("Completed")}
                </Box>
              </TableCell>
            </TableRow>
            <TableRow hover role="checkbox" tabIndex={-1}>
              <TableCell>
                <StyledTypo1> {"Workplan 1"}</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>Customer A</StyledTypo1>
              </TableCell>

              <TableCell>
                <StyledTypo1>City Name</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>{moment().format("YYYY-MM-DD")}</StyledTypo1>
              </TableCell>
              <TableCell>
                <Box
                  p={"10px"}
                  borderRadius={"20px"}
                  sx={{
                    border: (theme) => `1px solid ${theme.palette.yellow.main}`,
                    borderRadius: "6px",
                    color: "yellow.main",
                    textAlign: "center",
                  }}
                >
                  {translate("Inactive")}
                </Box>
              </TableCell>
            </TableRow>
            <TableRow hover role="checkbox" tabIndex={-1}>
              <TableCell>
                <StyledTypo1> {"Workplan 1"}</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>Customer A</StyledTypo1>
              </TableCell>

              <TableCell>
                <StyledTypo1>City Name</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>{moment().format("YYYY-MM-DD")}</StyledTypo1>
              </TableCell>
              <TableCell>
                <Box
                  p={"10px"}
                  borderRadius={"20px"}
                  sx={{
                    border: (theme) =>
                      `1px solid ${theme.palette.violet1.main}`,
                    borderRadius: "6px",
                    color: "violet1.main",
                    textAlign: "center",
                  }}
                >
                  In Progress
                </Box>
              </TableCell>
            </TableRow>
            <TableRow hover role="checkbox" tabIndex={-1}>
              <TableCell>
                <StyledTypo1> {"Workplan 1"}</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>Customer A</StyledTypo1>
              </TableCell>

              <TableCell>
                <StyledTypo1>City Name</StyledTypo1>
              </TableCell>
              <TableCell>
                <StyledTypo1>{moment().format("YYYY-MM-DD")}</StyledTypo1>
              </TableCell>
              <TableCell>
                <Box
                  p={"10px"}
                  borderRadius={"20px"}
                  sx={{
                    border: (theme) => `1px solid ${theme.palette.blue1.main}`,
                    borderRadius: "6px",
                    color: "blue1.main",
                    textAlign: "center",
                  }}
                ></Box>
              </TableCell>
            </TableRow> */}
          </TableBody>
        </Table>
      </TableContainer>
      <Box
        pt={"10px"}
        pb={"10px"}
        pr={"10px"}
        display={"flex"}
        justifyContent={"end"}
      >
        <Box>
          <Pagination
            onChange={handleChange}
            renderItem={(params) => <PaginationItem {...params} size="small" />}
            color="primary"
            count={totalPage}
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

export default WorkplanList;
