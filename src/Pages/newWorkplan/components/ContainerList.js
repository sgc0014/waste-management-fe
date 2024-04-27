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
} from "@mui/material";
import React from "react";
import ShareIcon from "@mui/icons-material/Share";
import { useSelector } from "react-redux";

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: "uppercase",
  fontSize: "12px",
  fontWeight: 600,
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

function ContainerList() {
  const { selectedWorkplan } = useSelector((state) => state.workplanReducer);

  const [value, setValue] = React.useState("summary");

  const handleRadioChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <Card sx={{ marginTop: "20px" }}>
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
                  <StyledTypo>
                    {" "}
                    Stops({selectedWorkplan?.filteredContainerList.length})
                  </StyledTypo>
                </TableCell>
                <TableCell>
                  <StyledTypo> Address</StyledTypo>
                </TableCell>
                <TableCell>
                  <StyledTypo> Status</StyledTypo>
                </TableCell>
                <TableCell>
                  <StyledTypo> Last Collection</StyledTypo>
                </TableCell>
                <TableCell>
                  <StyledTypo> Distance</StyledTypo>
                </TableCell>
                <TableCell>
                  <StyledTypo> Notes</StyledTypo>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {selectedWorkplan?.filteredContainerList &&
                selectedWorkplan?.filteredContainerList.map((data) => (
                  <TableRow hover role="checkbox" tabIndex={-1}>
                    <TableCell>
                      <StyledTypo1
                        sx={{ color: (theme) => theme.palette.primary.main }}
                      >
                        {" "}
                        {data?.IMEI}
                      </StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <StyledTypo1>
                        {" "}
                        {data?.CONTAINER_ADDRESS ?? "-"}
                      </StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <StyledTypo1>
                        <Box>
                          <LinearProgress
                            color="success"
                            sx={{ height: "12px", borderRadius: "12px" }}
                            variant="determinate"
                            value={
                              data?.VOLUME_50 === 1
                                ? 50
                                : data?.VOLUME_75 === 1
                                ? 75
                                : data?.VOLUME_EMPTY === 1
                                ? 0
                                : 100
                            }
                          />
                        </Box>
                        {data?.VOLUME_50 === 1
                          ? 50
                          : data?.VOLUME_75 === 1
                          ? 75
                          : data?.VOLUME_EMPTY === 1
                          ? 0
                          : 100}
                      </StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <StyledTypo1> August 2 2023, 11:09AM</StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <StyledTypo1> 10KM</StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <StyledTypo1
                        sx={{ color: (theme) => theme.palette.success.main }}
                      >
                        {" "}
                        Note 1
                      </StyledTypo1>
                    </TableCell>
                    {/* <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell> */}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Box pt={"50px"} pb={"10px"}>
          <Pagination
            renderItem={(params) => <PaginationItem {...params} size="small" />}
            color="primary"
            count={10}
          />
        </Box>
      </Box>
    </Card>
  );
}

export default ContainerList;
