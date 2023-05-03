import { Box, Button, Card, CardContent, FormControl, FormControlLabel, LinearProgress, Pagination, PaginationItem, Radio, RadioGroup, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography, styled } from '@mui/material';
import React from 'react'
import Detail from './Details';
import containerImg from '../../../../assets/images/containerbox.svg'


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


function DetailedWorkplan() {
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
              <TableCell><StyledTypo> ID</StyledTypo></TableCell>
              <TableCell><StyledTypo> Name</StyledTypo></TableCell>
              <TableCell><StyledTypo> Address</StyledTypo></TableCell>
              <TableCell><StyledTypo> Fullness</StyledTypo></TableCell>
              <TableCell><StyledTypo> Last collected</StyledTypo></TableCell>
              <TableCell><StyledTypo> </StyledTypo></TableCell>

            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1> 1</StyledTypo1></TableCell>

              <TableCell>
                <Box display={'flex'} alignItems={'center'} gap={'4px'}>
                  <img src={containerImg} alt="container" />
                  <StyledTypo1> 45465</StyledTypo1>
                </Box>

              </TableCell>
              <TableCell><StyledTypo1> Broadway 34 str.</StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 > Fri, 23 Mar 2023 16:20</StyledTypo1></TableCell>

              <TableCell> <Detail /></TableCell>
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

export default DetailedWorkplan