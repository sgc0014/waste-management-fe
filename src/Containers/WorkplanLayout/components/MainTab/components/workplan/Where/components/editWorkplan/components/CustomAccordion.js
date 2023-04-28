import { Box, Collapse, Grid, Typography } from '@mui/material'
import React from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';


function CustomAccordion({ children, title, date, isLast, value, checked, setChecked }) {

  const handleChange = () => {

    setChecked(value);
  };

  return (
    <Box>
      <Box>
        <Grid container spacing={'10px'} >
          <Grid item >
            <Box onClick={() => handleChange()} display={'flex'} alignItems={'center'} justifyContent={'center'} width={'48px'} height={'48px'} sx={{ background: theme => theme.palette.grey7.main }} borderRadius={'7px'} >
              {value === checked === value ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </Box>
          </Grid>
          <Grid item xs={10}>
            <Box cursor={'pointer'} onClick={() => handleChange()}>
              <Typography color={checked === value ? 'primary' : 'black'}>{title ?? 'Where'}</Typography>
              <Typography fontSize={'small'} variant='subtitle2' color={checked === value ? 'primary' : 'textSecondary'} >{date ?? 'Last Updated at 4:23 PM'} </Typography>

            </Box>
          </Grid>


        </Grid>
        <Grid container spacing={'10px'} >
          <Grid item >
            <Box display={'flex'} justifyContent={'center'} alignItems={'center'} width={'48px'} minHeight={!isLast ? '48px' : '0'} height={isLast ? '0' : '100%'}>
              <Box width={'1px'} height={'100%'} sx={{ background: theme => theme.palette.grey9.main }} />
            </Box>
          </Grid>
          <Grid item xs={10}>

            <Collapse in={checked} collapsedSize={0}>
              {children}
            </Collapse>
          </Grid>
        </Grid>
      </Box>

    </Box>

  )
}

export default CustomAccordion