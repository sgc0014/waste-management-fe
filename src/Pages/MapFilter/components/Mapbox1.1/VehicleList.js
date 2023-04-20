import * as React from 'react';
import { styled } from '@mui/material/styles';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { AccountCircle, Delete, DirectionsCar, Filter, FilterAlt, LocationOn, Search } from '@mui/icons-material';
import { Box, Button, Checkbox, Divider, FormControlLabel, FormGroup, Input, InputAdornment, MenuItem, Select, TextField } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { filterStart, setAllFilter } from '../../../../Redux/Action/mapAction';
import { StyledCheckbox } from '../../../../Components/StyledCheckbox';
import containerSvg from '../../../../assets/images/container.svg';
import onlineContainer from '../../../../assets/images/onlineContainer.svg';
import offlineContainer from '../../../../assets/images/offlineContainer.svg';
import onlineVehicle from '../../../../assets/images/onlineVehicle.svg';
import offlineVehicle from '../../../../assets/images/offlineVehicle.svg';
import offlineLift from '../../../../assets/images/offlineLift.svg';
import onlineLift from '../../../../assets/images/onlineLift.svg';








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

export default function VehicleList({ newVechiles, setNewVechiles,
  setVechilesList,
  vechilesList,
  containersList,
  setContainersList
}) {
  const { selectedVechile, vechiles, plate_event } = useSelector((state) => state.mapReducer);

  const dispatch = useDispatch()

  const [expanded, setExpanded] = React.useState(null);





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
    const updatedList = vechilesList.map(vechile => {
      return { ...vechile, show: false }
    })
    setVechilesList(updatedList)
  }
  const handleShowAllContainer = (showAll) => {
    const updatedList = containersList.map(vechile => {
      return { ...vechile, show: true }
    })
    setContainersList(updatedList)


  }

  const handleHideAllContainer = (e) => {
    const updatedList = containersList.map(vechile => {
      return { ...vechile, show: false }
    })
    setContainersList(updatedList)


  }

  const handleShowHide = (show, name, type = 'vehicle') => {
    if (type === 'vehicle') {
      const updatedList = vechilesList.map(vechile => {
        if (vechile?.name === name) {
          return { ...vechile, show: !vechile?.show }
        }
        return vechile
      })
      setVechilesList(updatedList)
    } else {
      const updatedList = containersList.map(vechile => {
        if (vechile?.name === name) {

          return { ...vechile, show: !vechile.show }
        }
        return vechile

      })
      setContainersList(updatedList)
    }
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
      <Box sx={{ border: theme => `1px solid ${theme.palette.grey.main}` }} padding={'5px'} m={'13px 0'} maxHeight={'40px'} borderRadius={'7px'} display={'flex'} alignItems={'center'}>
        <FilterAlt fontSize='small' sx={{ opacity: '0.4' }} />
        <Typography sx={{ opacity: '0.4' }} fontSize={'small'}>Filter by</Typography>
        <Select
          value={10}
          onChange={() => {

          }}
          disableUnderline
          variant='standard'
          sx={{ border: 'none', boxShadow: 'none', '.MuiOutlinedInput-notchedOutline': { border: 0 }, paddingLeft: '10px', paddingTop: '4px' }}
        >
          <MenuItem value={10}> <Typography fontSize={'small'}>Country</Typography></MenuItem>
          <MenuItem value={20}> <Typography fontSize={'small'}>Zone</Typography></MenuItem>
          <MenuItem value={30}> <Typography fontSize={'small'}>Neighbourhood</Typography></MenuItem>
        </Select>
        <Typography fontSize={'small'}>: Israel</Typography>
        <div style={{ flexGrow: 1 }} />
        <Button >
          <Typography textTransform={'capitalize'} fontSize={'small'} sx={{ color: (theme) => theme.palette.grey.main }}>Show</Typography>

        </Button>

      </Box>
      {/* <Box mt={'10px'} display={'flex'} alignItems={'center'} gap={'10px'} >

        <Typography sx={{ opacity: '0.4' }} fontSize={'small'}>Results:</Typography>
        <Typography fontSize={'small'}> 4 Vehicles | 4 Vehicle Lifts | 4</Typography>


      </Box> */}
      {/* <Box mt={'10px'} display={'flex'} alignItems={'center'} gap={'10px'} >

        <Typography sx={{ opacity: '0.4' }} fontSize={'small'}>Country:</Typography>
        <Typography fontSize={'small'}> Israel</Typography>


      </Box> */}

      <VehicleCollapse listType={'vehicle'} name={'Vehicle List'} data={newVechiles} onShowAll={handleShowAllList} onHideAll={handleHideAllList} expandedValue={'panel1'} expanded={expanded} handleChange={handleChange} handleShowHide={handleShowHideList} selectedVechile={selectedVechile} Icon={<DirectionsCar />} />

      <VehicleCollapse listType={'lift'} name={'Vehicle Lift'} data={vechilesList} onShowAll={handleShowAll} onHideAll={handleHideAll} expandedValue={'panel2'} expanded={expanded} handleChange={handleChange} handleShowHide={handleShowHide} selectedVechile={selectedVechile} Icon={<LocationOn />} />

      <VehicleCollapse listType={'container'} name={'Containers Lift'} data={containersList} onShowAll={handleShowAllContainer} onHideAll={handleHideAllContainer} expandedValue={'panel3'} expanded={expanded} handleChange={handleChange} handleShowHide={
        (show, name) => handleShowHide(show, name, 'container')} selectedVechile={selectedVechile} Icon={
          <img src={containerSvg} alt={'img'} />} />

      {/* <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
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
      </Accordion> */}

    </div>
  );
}

export const VehicleCollapse = ({ listType = 'vehicle', name, expanded, expandedValue, handleChange, data, onShowAll, onHideAll, selectedVechile, handleShowHide, Icon }) => {
  const dispatch = useDispatch()
  const [showAll, setShowAll] = React.useState(true);
  const [hideAll, setHideAll] = React.useState(false);
  const [type, setType] = React.useState('All');
  const [search, setSearch] = React.useState('')


  React.useEffect(() => {
    const isAllShow = data.find(el => !el.show) ? false : true
    const isAllHide = data.find(el => el.show) ? false : true

    if (!isAllShow && showAll) {
      setShowAll(false)
    }

    if (!isAllHide && hideAll) {
      setHideAll(false)
    }
    if (isAllHide && !hideAll && !isAllShow) {
      setHideAll(true)
    }
  }, [data])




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

  const isOnline = (data) => (data && data?.latitude) || (!!data?.latitude);
  const filteredData = data.filter(el => type === 'All' ? true :
    type === 'Online' ? isOnline(el) : !isOnline(el)).filter(el => !!search.length
      ? el?.deviceName?.toLowerCase()?.startsWith(search?.toLowerCase()) || el?.name?.toLowerCase()?.startsWith(search?.toLowerCase())
      : true
    )
  return (
    <Accordion expanded={expanded === expandedValue} onChange={handleChange(expandedValue)}>
      <AccordionSummary aria-controls="panel1d-content" id="panel1d-header">
        <Box pl={'5px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}
        >
          <Box  display={'flex'} gap={'10px'} alignItems={'center'} width={'146px'}>

            {Icon}
            <Typography fontSize={'small'} >{name ?? 'Vehicle'} {`(${data.length})`}</Typography>
          </Box>

          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} checked={showAll} onChange={handleShowAll} />} label={
              <Typography fontWeight={400} variant="subtitle2" fontSize={'small'} >Show</Typography>

            } />
          </FormGroup>
          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse', marginLeft: 'auto' }} control={<Checkbox color={'success'} checked={hideAll} onChange={handleHideAll} />} label={
              <Typography fontWeight={400} variant="subtitle2" fontSize={'small'} >Hide</Typography>

            } />
          </FormGroup>

        </Box>

      </AccordionSummary>

      <AccordionDetails>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-around'} >
          <TextField
            sx={{
              maxWidth: "160px", mr: '10px',

            }}
            value={search}
            onChange={(e) => setSearch(e.target
              .value)}
            variant="outlined"
            placeholder="Search"
            InputProps={{
              startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
              style: {
                height: "35px",
                borderRadius: '6px'

              },
            }}

          />
          <FormGroup>
            <FormControlLabel control={<StyledCheckbox checked={type === 'All'} onChange={() => { setType('All') }} />} label={
              <Typography sx={{ opacity: true ? 1 : '0.4', fontSize: '12px' }} >ALL</Typography>

            } />
          </FormGroup>
          <FormGroup>
            <FormControlLabel control={<StyledCheckbox checked={type === 'Online'} onChange={() => { setType('Online') }} />} label={
              <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '12px' }} >ONLINE</Typography>

            } />
          </FormGroup>
          <FormGroup>
            <FormControlLabel control={<StyledCheckbox color={'success'} checked={type === 'Offline'} onChange={() => {
              setType('Offline')
            }} />} label={
              <Typography sx={{ opacity: false ? 1 : '0.4', fontSize: '12px' }} >OFFLINE</Typography>

            } />
          </FormGroup>
        </Box>
        <Box maxHeight={'400px'} sx={{ overflowX: 'auto' }}>

          {data && filteredData?.map(data => (

            <VehicleShow listType={listType} dispatch={dispatch} selectedVechile={selectedVechile} handleShowHide={handleShowHide} data={data} showAll={showAll} hideAll={hideAll} />
          ))}
        </Box>
      </AccordionDetails>
    </Accordion>
  )
}
export const VehicleShow = ({ dispatch, selectedVechile, data, status, handleShowHide: handleShowHideAll, listType }) => {
  const name = data?.name ?? ''
  const [show, setShow] = React.useState(true)

  React.useEffect(() => {
    setShow(data?.show)
  }, [data])




  const handleShowHide = () => {
    setShow(!show)
    handleShowHideAll(show, name)


  }

  const isOnline = (data?.device_gps_data && data?.device_gps_data[0]?.latitude) || (!!data?.latitude);

  const logo = listType === 'vehicle' ? (isOnline ? onlineVehicle : offlineVehicle) :
    listType === 'container' ? (isOnline ? onlineContainer : offlineContainer) :
      (isOnline ? onlineLift : offlineLift)


  return (
    <Box pl={'20px'} gap={'10px'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
      <Box display={'flex'} alignItems={'center'} gap={'10px'}>
        <img src={logo} alt="logo-img" />
        <Typography fontSize={'small'} >{name ?? ''}</Typography>
        <Typography color={'grey.main'} fontSize={'small'} >{(isOnline ? 'ONLINE' : 'OFFLINE') ?? 'OFFLINE'}</Typography>
      </Box>
      <FormGroup>
        <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<StyledCheckbox color={'success'} checked={show} onChange={handleShowHide} />} label={
          <Typography sx={{ opacity: show ? 1 : '0.4' }} fontSize={'small'} >Show</Typography>

        } />
      </FormGroup>
      <FormGroup>
        <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<StyledCheckbox color={'success'} checked={!show} onChange={handleShowHide} />} label={
          <Typography sx={{ opacity: !show ? 1 : '0.4' }} fontSize={'small'} >Hide</Typography>

        } />
      </FormGroup>
    </Box>
  )
}