import { Box, Button, Card, CardContent, FormControl, FormControlLabel, LinearProgress, Pagination, PaginationItem, Radio, RadioGroup, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography, styled } from '@mui/material';
import React from 'react'
import ShareIcon from '@mui/icons-material/Share';

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: 'uppercase',
  fontSize: '12px',
  fontWeight: 600
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey4.main,
  fontSize: '14px'
}));
const StyledFormControlLabel = styled((props) => {
  const { ...other } = props;
  return <FormControlLabel {...other} />;
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));


function SummaryWorkpanReport() {
  const [value, setValue] = React.useState('summary');

  const handleRadioChange = (event) => {
    setValue((event.target).value);

  };

  return (
    <Box >


      <TableContainer>

        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={'medium'}
          key={10}

        >
          <TableHead>
            <TableRow>
              <TableCell></TableCell>
              <TableCell><StyledTypo> Planned</StyledTypo></TableCell>
              <TableCell><StyledTypo> Actual</StyledTypo></TableCell>
              <TableCell><StyledTypo> Percentile</StyledTypo></TableCell>
              <TableCell><StyledTypo> Trend</StyledTypo></TableCell>
              <TableCell><StyledTypo> Notes</StyledTypo></TableCell>
              <TableCell><StyledTypo> Share</StyledTypo></TableCell>

            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> Total Lifts</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
              <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell>
            </TableRow>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> Total Bins</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Position Open</StyledTypo1></TableCell>
              <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell>
            </TableRow>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> Position Close</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
              <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell>
            </TableRow>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> 240/360</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
              <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell>
            </TableRow>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> Total Lifts</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
              <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell>
            </TableRow>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> Total Lifts</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
              <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell>
            </TableRow>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> Total Lifts</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
              <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell>
            </TableRow>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> Total Lifts</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
              <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell>
            </TableRow>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> Total Lifts</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> 34</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
              <TableCell> <Button endIcon={<ShareIcon />} color="success" variant='contained'>Share</Button></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <Box pt={'50px'} pb={'10px'}>

        <Pagination renderItem={(params) => (
          <PaginationItem {...params} size='small' />
        )} color="primary" count={10} />
      </Box>


    </Box>
  )
}

export default SummaryWorkpanReport