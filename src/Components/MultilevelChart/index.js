import FilterAltIcon from '@mui/icons-material/FilterAlt'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import FormLabel from '@mui/material/FormLabel'
import IconButton from '@mui/material/IconButton'
import Popover from '@mui/material/Popover'
import { Typography as MuiTypography } from '@mui/material/'

import * as React from 'react'

import FormControl from '@mui/material/FormControl'
import MenuItem from '@mui/material/MenuItem'
import OutlinedInput from '@mui/material/OutlinedInput'
import Select from '@mui/material/Select'
import { styled, useTheme } from '@mui/material/styles'

import FusionCharts from 'fusioncharts/core'
import Multilevelpie from 'fusioncharts/viz/multilevelpie'

import FusionTheme from 'fusioncharts/themes/fusioncharts.theme.fusion'
import ReactFC from 'react-fusioncharts'
import { useDispatch, useSelector } from 'react-redux'
import {
  filterStart,
  onClickChart,
  onClickChart1,
  setAllFilter,
  setFilter,
} from "../../Redux/Action/filterAction";
import { getLanguageBasedAlignmentTable,  } from "../../helpers/common";
import { isEmpty } from "lodash";
import { useTranslation } from 'react-i18next'

// Resolves charts dependancy
ReactFC.fcRoot(FusionCharts, Multilevelpie, FusionTheme)

const ITEM_HEIGHT = 48
const ITEM_PADDING_TOP = 8
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
    direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'

  },
};

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'average'
})(({ theme, average }) => ({
  fontSize: '13px',
  fontWeight: 700,
  color: average >= 0 ? theme.palette.success.main : theme.palette.error.main,
  margin: '10px'
}))

const Typography2 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'average'
})(({ theme, average }) => ({
  fontSize: '13px',
  fontWeight: 500,
  margin: '10px'
}))

function getStyles (name, personName, theme) {
  return {
    fontWeight:
      personName.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium,
        direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'
  };
}

export default function MultilevelPieChart ({
  title,
  total,
  filter,
  data,
  options,
  handleReset,
  handleFilter,
  chartConfig,
  name,
  filterTitle,
  currentFilterStateData,
  average = null,
  current = null
}) {
  const {t:translate} = useTranslation()

  const theme = useTheme()
  const dispatch = useDispatch()
  const { group_by, selectedVechile } = useSelector(
    state => state.filterReducer
  )
  const filterState = useSelector(state => state.filterReducer)

  const [anchorEl, setAnchorEl] = React.useState(null)
  const [personName, setPersonName] = React.useState([])

  React.useEffect(() => {
    setPersonName(currentFilterStateData)
  }, [currentFilterStateData])

  const handleChange = event => {
    const {
      target: { value }
    } = event
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split('|') : value
    )
  }

  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  const handleResetFilter = () => {
    setPersonName([])
    dispatch(setFilter({ name: name, value: [] }))
    dispatch(filterStart())
    handleClose()
  }
  const handleSave = () => {
    dispatch(setFilter({ name: name, value: personName }))

    dispatch(filterStart())
    handleClose()
  }
  const chartClickEvent = (eventObj, dataObj, groupBy) => {
    console.log(
      'click triggered',
      'eventObj',
      eventObj,
      'dataObj',
      dataObj,
      'groupBy',
      'eventObj?.sender',
      eventObj?.sender,
      eventObj?.sender?.args?.dataSource,
      eventObj?.data?.toolText
    );

    if (
      eventObj &&
      eventObj?.data &&
      eventObj?.data?.toolText &&
      eventObj?.sender?.args?.dataSource?.category[0]?.category[0]?.label
    ) {
      const label = eventObj?.data?.toolText?.split(",")[0] ?? "";
      const actualValue = eventObj?.data?.toolText?.split(",")[1] ?? "";

      console.log('label==>',label,'actualValue==>',actualValue)
      //prevent click on chart center from activating action
      if (!eventObj?.data?.toolText.toLowerCase().includes('bin')) {
        //check if category is clicked or outer layer is clicked(vechile,zone,city)

        if (
          label &&
          (label.toLowerCase().includes('capacity') ||
            label.toLowerCase().includes('size') ||
            label.toLowerCase().includes('position') ||
            label.toLowerCase().includes('color') ||
            label.toLowerCase().includes('capacity'))
        ) {
          dispatch(onClickChart(label, name))
        } else {
          let categoryList =
            eventObj?.sender?.args?.dataSource?.category[0]?.category;

          if (groupBy && groupBy?.name.toLowerCase().includes('vehicle')) {
            dispatch(
              onClickChart(label, 'selectedVechile', false, false, false)
            )
          }
          if (groupBy && groupBy?.name.toLowerCase().includes('city')) {
            dispatch(onClickChart(label, 'selectedCity', false, false, false))
          }

          if (groupBy && groupBy?.name.toLowerCase().includes('zone')) {
            dispatch(onClickChart(label, 'selectedZone', false, false, false))
          }
          let selectedCat = categoryList.find(
            (cat) => String(cat?.value) === String(actualValue)
          );

          console.log("selectedCategory", categoryList, selectedCat, label);
          if (selectedCat) {
            dispatch(onClickChart(selectedCat?.label, name));
          }
          //set category
        }
      }
    }
  }
  console.log('data', data)
  const allCategory = data.map(el => el?.category)
  const allValue = data.map(el => el?.value)
  return (
    <Card
      sx={{ maxWidth: 345, position: 'relative', minHeight: '413px' }}
      key={
        data &&
        data[0] &&
        data[0]?.category &&
        `${allCategory[0].length} ${allValue.length} ${data[0]?.category[0]?.value}${data[0]?.category[0]?.label} ${data.length} ${filterState[name]} ${group_by?.name}`
      }
    >
      <CardContent
        style={{
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        }}
      >
        <MuiTypography level="h2" fontSize="md" sx={{ mb: 0.5,height:'60px' }}>
          {title}
        </MuiTypography>
        <MuiTypography sx={{ height: '33px' }} variant='h5'>
          {total}
        </MuiTypography>

        {average !== null && (
          <Typography1 average={average} variant='h5'>
            {'('}
            {average}
            {'%)'}
          </Typography1>
        )}
        {average !== null && current !== null && (
          <Typography2>
            {translate(`Average per day`)}
            {' : '}
            <span style={{ fontWeight: 500 }}>{current}</span>
          </Typography2>
        )}
        <MuiTypography variant='body2' color='text.secondary'>
          {translate(filter) && !!filter.length
            ? translate(`From ${filter}`)
            : ''}
        </MuiTypography>

        <IconButton
          aria-label='bookmark'
          variant='plain'
          color='neutral'
          size='sm'
          sx={{ position: 'absolute', top: '5px', right: '5px' }}
          onClick={handleClick}
        >
          <FilterAltIcon />
        </IconButton>
      </CardContent>

      {!isEmpty(data) && (
        <ReactFC
          type='multilevelpie'
          width='100%'
          height='270'
          dataFormat='JSON'
          dataSource={{
            chart: {
              ...chartConfig,
              showValues: "0",
              plotToolText: "$label,$value, <br> $percentValue of total",
              showPlotBorder: "1",
              pieborderthickness: "2",
              hoverfillcolor: "#CCCCCC",
              piebordercolor: "#FFFFFF",
              labelPosition: "inside",
              baseFontSize: "12",
              piefillalpha: "100",
            },

            category: data
          }}
          fcEvent-dataplotClick={(el, d) => chartClickEvent(el, d, group_by)}
        />
      )}

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
        disableScrollLock={true}
      >
        <Box
          sx={{
            p: 1,
            direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          }}
        >
          <MuiTypography sx={{ p: 2 }}>
            {translate('Filter Option')}
          </MuiTypography>

          <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
            <FormLabel>{filterTitle ?? translate('Select Graph')}</FormLabel>
            <Select
              multiple
              displayEmpty
              
              value={personName}
            
              onChange={handleChange}
              input={<OutlinedInput />}
              renderValue={selected => {
                if (selected.length === 0) {
                  return <em>{translate('Placeholder')}</em>
                }

                return selected.map(d => translate(d)).join('| ')
              }}
              MenuProps={MenuProps}
              inputProps={{ 'aria-label': 'Without label' }}
            >
              <MenuItem disabled value=''>
                <em>{translate('Placeholder')}</em>
              </MenuItem>
              {options &&
                options.map(item => (
                  <MenuItem
                    key={item?.name}
                    value={item?.name}
                    style={getStyles(item?.name, personName, theme)}
                  >
                    {translate(item?.name)}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Box sx={{ flexGrow: 1 }} />
            <Button
              variant='text'
              size='sm'
              color='primary'
              aria-label='Explore Bahamas Islands'
              sx={{ ml: 'auto' }}
              onClick={handleResetFilter}
            >
              {translate('Reset')}
            </Button>
            <Button
              variant='contained'
              size='sm'
              color='primary'
              aria-label='Explore Bahamas Islands'
              sx={{ ml: 'auto', fontWeight: 600 }}
              onClick={handleSave}
              disabled={!!personName.length ? false : true}
            >
              {translate('Apply')}
            </Button>
          </Box>
        </Box>
      </Popover>
    </Card>
  )
}
