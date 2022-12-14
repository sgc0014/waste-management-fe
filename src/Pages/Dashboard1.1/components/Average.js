import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { red } from '@mui/material/colors';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import Popover from '@mui/material/Popover';
import OutlinedInput from '@mui/material/OutlinedInput';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Select from '@mui/material/Select';
import CardContent from '@mui/material/CardContent';

import FusionCharts from 'fusioncharts/core';
import Bar2D from 'fusioncharts/viz/bar2d';
import ReactFC from 'react-fusioncharts';
import FusionTheme from 'fusioncharts/themes/fusioncharts.theme.fusion';
import { useDispatch, useSelector } from 'react-redux';
import { filterStart, setFilter } from '../../../Redux/Action/filterAction';

// Resolves charts dependancy
ReactFC.fcRoot(FusionCharts, Bar2D, FusionTheme);

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 150
    }
  }
};

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder'
];

function getStyles(name, personName, theme) {
  return {
    fontWeight:
      personName.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium
  };
}

export default function CardOverview({ title, total, filter, data, options, currentValue, setCurrentValue }) {
  const theme = useTheme();

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [averageOption, setAverageOption] = React.useState('Average Bin');
  const [personName, setPersonName] = React.useState([]);
  const [filterCity, setFilterCity] = React.useState([]);
  const [filterZone, setFilterZone] = React.useState([]);
  const [filterVechile, setFilterVechile] = React.useState([]);



  const { zones, destinations, vechiles } = useSelector((state) => state.filterReducer);

  React.useEffect(() => {
    if (currentValue) {
      setAverageOption(currentValue)
    }
  }, [currentValue])


  const handleAverageChange = (event) => {
    const {
      target: { value }
    } = event;

    if (setCurrentValue) {
      setCurrentValue(value)
      return
    }
    setAverageOption(
      value
    );
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const dispatch = useDispatch()
  const handleCityFilter = (event, name) => {
    const {
      target: { value }
    } = event;
    if (name === 'destination') {

      dispatch(
        setFilter({
          name: 'selectedCity',
          value: value
        })
      );
      setFilterCity(
        // On autofill we get a stringified value.
        typeof value === 'string' ? value.split(',') : value
      );
    }
    if (name === 'vechile') {
      dispatch(
        setFilter({
          name: 'selectedVechile',
          value: value
        })
      );
      setFilterVechile(
        // On autofill we get a stringified value.
        typeof value === 'string' ? value.split(',') : value
      );
    }
    if (name === 'zone') {
      dispatch(
        setFilter({
          name: 'selectedZone',
          value: value
        })
      );
      setFilterZone(
        // On autofill we get a stringified value.
        typeof value === 'string' ? value.split(',') : value
      );
    }

  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const handleReset = () => {
    dispatch(
      setFilter({
        name: 'selectedCity',
        value: []
      })
    );
    dispatch(
      setFilter({
        name: 'selectedVechile',
        value: []
      })
    );
    dispatch(
      setFilter({
        name: 'selectedZone',
        value: []
      })
    );
  }
  const handleApply = () => {
    handleClose()
    dispatch(filterStart())
  }
  return (
    <Card sx={{ maxWidth: 400, position: 'relative' }}>
      <CardContent>
        <Box sx={{ display: 'flex' }}>
          <div>
            <Typography level="h2" fontSize="md" sx={{ mt: 1, mb: 0.5 }}>
              {title}
            </Typography>
          </div>
          <FormControl sx={{ ml: 2, width: 175 }}>
            <Select
              size="small"
              displayEmpty
              value={averageOption}
              onChange={handleAverageChange}
              input={<OutlinedInput />}
              renderValue={(selected) => {
                if (selected.length === 0) {
                  return <em>Placeholder</em>;
                }

                return selected;
              }}
              MenuProps={MenuProps}
              inputProps={{ 'aria-label': 'Without label' }}
            >
              <MenuItem disabled value="">
                <em>Placeholder</em>
              </MenuItem>
              {options.map((name) => (
                <MenuItem
                  key={name}
                  value={name}
                  style={getStyles(name, personName, theme)}
                >
                  {name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <IconButton
          aria-label="bookmark"
          variant="plain"
          color="neutral"
          size="sm"
          sx={{ position: 'absolute', top: 16, right: 8 }}
          onClick={handleClick}
        >
          <FilterAltIcon />
        </IconButton>
      </CardContent>

      <ReactFC
        type="bar2d"
        width="100%"
        height="400"
        dataFormat="JSON"
        dataSource={data}
      />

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
      >
        <Box sx={{ p: 1 }}>
          <Typography sx={{ p: 2 }}>Filter Option</Typography>

          <Grid container direction="column" spacing={2}>
            <Grid item xs={6}>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>City</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  value={filterCity}
                  onChange={(e) => handleCityFilter(e, 'destination')}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>Placeholder</em>;
                    }

                    return selected.join(', ');
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ 'aria-label': 'Without label' }}
                >
                  <MenuItem disabled value="">
                    <em>Placeholder</em>
                  </MenuItem>
                  {destinations.map((name) => (
                    <MenuItem
                      key={name}
                      value={name}
                      style={getStyles(name, filterCity, theme)}
                    >
                      {name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={6}>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>Zones</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  value={filterZone}
                  onChange={(e) => handleCityFilter(e, 'zone')}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>Placeholder</em>;
                    }

                    return selected.join(', ');
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ 'aria-label': 'Without label' }}
                >
                  <MenuItem disabled value="">
                    <em>Placeholder</em>
                  </MenuItem>
                  {zones.map((name) => (
                    <MenuItem
                      key={name}
                      value={name}
                      style={getStyles(name, filterZone, theme)}
                    >
                      {name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>Vechile</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  value={filterVechile}
                  onChange={(e) => handleCityFilter(e, 'vechile')}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>Placeholder</em>;
                    }

                    return selected.join(', ');
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ 'aria-label': 'Without label' }}
                >
                  <MenuItem disabled value="">
                    <em>Placeholder</em>
                  </MenuItem>
                  {vechiles.map((name) => (
                    <MenuItem
                      key={name}
                      value={name}
                      style={getStyles(name, filterVechile, theme)}
                    >
                      {name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Box sx={{ flexGrow: 1 }} />
            <Button
              variant="text"
              size="sm"
              color="primary"
              aria-label="Explore Bahamas Islands"
              sx={{ ml: 'auto' }}
              onClick={handleReset}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              size="sm"
              color="primary"
              aria-label="Explore Bahamas Islands"
              sx={{ ml: 'auto', fontWeight: 600 }}
              onClick={handleApply}
            >
              Apply
            </Button>
          </Box>
        </Box>
      </Popover>
    </Card>
  );
}
