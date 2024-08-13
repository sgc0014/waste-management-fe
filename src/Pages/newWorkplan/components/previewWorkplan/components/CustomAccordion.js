import { Box, Collapse, Grid, Typography } from '@mui/material'
import React from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useTranslation } from 'react-i18next';


function CustomAccordion({ defaultValue = false, children, title, date, isLast }) {
  const [checked, setChecked] = React.useState(defaultValue);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };
  const {t:translate} = useTranslation()


  return (
    <Box>
      <Box>
        <Grid container spacing={'10px'} >
          <Grid item >
            <Box onClick={() => handleChange()} display={'flex'} alignItems={'center'} justifyContent={'center'} width={'48px'} height={'48px'} sx={{ background: theme => theme.palette.grey7.main }} borderRadius={'7px'} >
              {checked ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </Box>
          </Grid>
          <Grid item xs={10}>
            <Box>
              <Typography>{title ?? translate('Where')}</Typography>
              <Typography fontSize={'small'} variant='subtitle2' color={'textSecondary'}>{date ?? 'Last Updated at 4:23 PM'} </Typography>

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