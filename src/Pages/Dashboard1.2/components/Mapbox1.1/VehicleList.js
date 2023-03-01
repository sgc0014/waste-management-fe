import * as React from 'react';
import { styled } from '@mui/material/styles';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { Delete, DirectionsCar, LocationOn } from '@mui/icons-material';
import { Box, Checkbox, FormControlLabel, FormGroup } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { filterStart, setAllFilter } from '../../../../Redux/Action/filterAction';

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  '&:not(:last-child)': {
    borderBottom: 0,
  },
  '&:before': {
    display: 'none',
  },
  backgroundColor:
    'transparent',
  border: 'none',
  boxShadow: 'none'


}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: '0.9rem' }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor:
    'transparent',
  flexDirection: 'row-reverse',
  '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
    transform: 'rotate(90deg)',
  },
  // '& .MuiAccordionSummary-content': {
  //   marginLeft: theme.spacing(1),
  // },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  background: 'transparent',
  boxShadow: 'none'
}));

export default function VehicleList({ newVechiles, setNewVechiles }) {
  const { selectedVechile, vechiles } = useSelector((state) => state.filterReducer);
  const dispatch = useDispatch()

  const [expanded, setExpanded] = React.useState('panel1');
  const [vechilesList, setVechilesList] = React.useState([]);


  React.useEffect(() => {
    if (vechiles) {
      setVechilesList(vechiles?.map(el => {
        return {
          name: el,
          show: selectedVechile.length === 0 || selectedVechile.find(data => data === el) ? true : false,
        }
      }))
    }
  }, [vechiles, selectedVechile])




  const handleChange = (panel) => (event, newExpanded) => {
    //block checkbox from triggering expand value
    if (event?.target?.checked === undefined) {
      setExpanded(newExpanded ? panel : false);
    }
  };
  const handleShowAll = (showAll) => {

    if (showAll) {
      dispatch(setAllFilter({
        selectedVechile: []
      }))
      dispatch(filterStart())
    } else {
      dispatch(setAllFilter({
        selectedVechile: vechiles
      }))
      dispatch(filterStart())
    }

  }
  const handleHideAll = (e) => {

  }
  const handleShowHide = (show, name) => {

    const updatedList = vechilesList.map(vechile => {
      if (vechile?.name === name) {
        return { ...vechile, show: !vechile?.show }
      }
      return vechile
    })
    if (show) {

      // setVechilesList(updatedList)
      dispatch(setAllFilter({
        selectedVechile: updatedList.filter(el => el?.show === true).map(data => data?.name)
      }))
    } else {
      dispatch(setAllFilter({
        selectedVechile: updatedList.filter(el => el?.show === false).map(data => data?.name)
      }))

    }
    dispatch(filterStart())

  }

  const handleShowHideList = (show, name) => {

    const updatedList = newVechiles.map(vechile => {
      if (vechile?.name === name) {
        return { ...vechile, show: !vechile?.show }
      }
      return vechile
    })
    if (show) {

      setNewVechiles(updatedList)

    } else {
      setNewVechiles(updatedList)


    }
    // dispatch(filterStart())
  }
  const handleShowAllList = (showAllList) => {
    const updatedList = newVechiles.map(vechile => {
      return { ...vechile, show: true }

    })
    setNewVechiles(updatedList)



  }
  const handleHideAllList = (hideAllList) => {
    const updatedList = newVechiles.map(vechile => {
      return { ...vechile, show: false }

    })
    setNewVechiles(updatedList)
  }

  return (
    <div>
      <VehicleCollapse name={'Vehicle List'} data={newVechiles} onShowAll={handleShowAllList} onHideAll={handleHideAllList} expandedValue={'panel1'} expanded={expanded} handleChange={handleChange} handleShowHide={handleShowHideList} selectedVechile={selectedVechile} Icon={DirectionsCar} />

      <VehicleCollapse name={'Vehicle Lift'} data={vechilesList} onShowAll={handleShowAll} onHideAll={handleHideAll} expandedValue={'panel2'} expanded={expanded} handleChange={handleChange} handleShowHide={handleShowHide} selectedVechile={selectedVechile} Icon={LocationOn} />

      <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
        <AccordionSummary aria-controls="panel1d-content" id="panel1d-header">

          <Box pl={'5px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>

            <Delete />
            <Typography fontSize={'small'} >Containers {'(4)'}</Typography>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show All</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide All</Typography>

              } />
            </FormGroup>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Container 1</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >ON ROUTE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide</Typography>

              } />
            </FormGroup>
          </Box>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Container 2</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >OFFLINE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >PARKED</Typography>

              } />
            </FormGroup>
          </Box>
          <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>
              <Typography fontSize={'small'} >Container 3</Typography>
              <Typography color={'grey.main'} fontSize={'small'} >ON ROUTE</Typography>
            </Box>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Show</Typography>

              } />
            </FormGroup>
            <FormGroup>
              <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
                <Typography fontSize={'small'} >Hide</Typography>

              } />
            </FormGroup>
          </Box>
        </AccordionDetails>
      </Accordion>

    </div>
  );
}

export const VehicleCollapse = ({ name, expanded, expandedValue, handleChange, data, onShowAll, onHideAll, selectedVechile, handleShowHide, Icon }) => {
  const dispatch = useDispatch()
  const [showAll, setShowAll] = React.useState(true);
  const [hideAll, setHideAll] = React.useState(false);
  const handleShowAll = (e) => {
    if (!showAll) {
      setShowAll(true)
      setHideAll(false)
      onShowAll && onShowAll(!showAll)
    } else {
      handleHideAll()
    }


  }
  const handleHideAll = (e) => {
    if (!hideAll) {
      setHideAll(true)
      setShowAll(false)
      onHideAll && onHideAll(!hideAll)
    } else {
      handleShowAll()
    }

  }
  return (
    <Accordion expanded={expanded === expandedValue} onChange={handleChange(expandedValue)}>
      <AccordionSummary aria-controls="panel1d-content" id="panel1d-header">
        <Box pl={'5px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>

          <Icon />
          <Typography fontSize={'small'} >{name ?? 'Vehicle'} {`(${data.length})`}</Typography>
          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} checked={showAll} onChange={handleShowAll} />} label={
              <Typography fontSize={'small'} >Show All</Typography>

            } />
          </FormGroup>
          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} checked={hideAll} onChange={handleHideAll} />} label={
              <Typography fontSize={'small'} >Hide All</Typography>

            } />
          </FormGroup>

        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <Box maxHeight={'400px'} sx={{ overflowX: 'auto' }}>

          {data && data?.map(data => (

            <VehicleShow dispatch={dispatch} selectedVechile={selectedVechile} handleShowHide={handleShowHide} data={data} showAll={showAll} hideAll={hideAll} />
          ))}
        </Box>
      </AccordionDetails>
    </Accordion>
  )
}
export const VehicleShow = ({ dispatch, selectedVechile, data, status, handleShowHide: handleShowHideAll, }) => {
  const name = data?.name ?? ''
  const [show, setShow] = React.useState(true)

  React.useEffect(() => {
    setShow(data?.show)
  }, [data])




  const handleShowHide = () => {
    setShow(!show)
    handleShowHideAll(show, name)


  }
  return (
    <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
      <Box display={'flex'} alignItems={'center'} gap={'10px'}>
        <Typography fontSize={'small'} >{name ?? ''}</Typography>
        <Typography color={'grey.main'} fontSize={'small'} >{((data?.device_gps_data && data?.device_gps_data[0]?.latitude) ? 'ONLINE' : 'OFFLINE') ?? 'OFFLINE'}</Typography>
      </Box>
      <FormGroup>
        <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} checked={show} onChange={handleShowHide} />} label={
          <Typography fontSize={'small'} >Show</Typography>

        } />
      </FormGroup>
      <FormGroup>
        <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} checked={!show} onChange={handleShowHide} />} label={
          <Typography fontSize={'small'} >Hide</Typography>

        } />
      </FormGroup>
    </Box>
  )
}