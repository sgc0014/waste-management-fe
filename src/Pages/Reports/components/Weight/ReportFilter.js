import * as React from 'react';
// import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';

import {
  Autocomplete,
  FormControl,
  FormLabel,
  OutlinedInput,
  Popover,
  Select,
  TextField,
  Typography
} from '@mui/material';

import { FilterAlt } from '@mui/icons-material';

import { MenuProps } from '@/Helper';
import { translate } from '@/helpers/common';
import { useDispatch, useSelector } from 'react-redux';
import {
  filterReport,
  filterStart,
  setAllFilter
} from '@/Redux/Action/filterAction';
import { getAllLocationWithLimitedData } from '@/Redux/Action/locationAction';

function ReportFilter() {
  const {
    vechiles,
    containers,
    containerGroupOptions,
    inputVechiles,
    selectedCity: storeSelectedCity,
    selectedZone: storeSelectedZone,
    selectedSite: storeSelectedSite,
    selectedRegion: storeSelectedRegion,
    selectContainerTypeOptions,
    selectedVechile: storeSelectedVechile,
    selectedDriverClass,
    destinations,
    zones,
    binPositionOptions,
    binColorOptions,
    binSizeOptions,
    liftStatusOptions,
    liftTypeOptions,
    capacityOptions,
    serialsList,
    selectedContainerFullnessOptions,
    containerTypeOptions,
    containerFullnessOptions,
    vehicleTypeOptions,
    vehicleTypeWeightOptions,
    selectedVehicleType: storeSelectedVehicleType,
    selectedVehicleWeight: storeSelectedVehicleWeight,
    selectedEntrancePoint: storeSelectedEntrancePoint,
    selectedExitPoint: storeSelectedExitPoint
  } = useSelector((state) => state.filterReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Locations } = useSelector((state) => state.locationReducer);

  const dispatch = useDispatch();

  const [anchorEl1, setAnchorEl1] = React.useState(null);
  const [selectedCity, setSelectedCity] = React.useState([]);
  const [selectedZone, setSelectedZone] = React.useState([]);
  const [selectedVechile, setSelectedVechile] = React.useState([]);
  const [selectedDriver, setSelectedDriver] = React.useState([]);
  const [selectedSite, setSelectedSite] = React.useState([]);
  const [selectedRegion, setSelectedRegion] = React.useState([]);
  const [selectedType, setSelectedType] = React.useState([]);
  const [selectedPosition, setSelectedPosition] = React.useState([]);
  const [selectedCapacity, setSelectedCapacity] = React.useState([]);
  const [selectedColor, setSelectedColor] = React.useState([]);
  const [selectedStatus, setSelectedStatus] = React.useState([]);
  const [selectedSize, setSelectedSize] = React.useState([]);
  const [selectedLiftType, setSelectedLiftType] = React.useState([]);
  const [selectedSerial, setSelectedSerial] = React.useState([]);
  const [selectedContainerFullness, setSelectedContainerFullness] =
    React.useState([]);
  const [selectedContainerType, setSelectedContainerType] = React.useState([]);
  const [selectedVehicleType, setSelectedVehicleType] = React.useState([]);
  const [selectedVehicleWeight, setSelectedVehicleWeight] = React.useState([]);
  const [selectedExitPoint, setSelectedExitPoint] = React.useState([]);
  const [selectedEntrancePoint, setSelectedEntrancePoint] = React.useState([]);

  const handleClickFilter = (event) => {
    setAnchorEl1(event.currentTarget);
  };

  const handleCloseFilter = () => {
    setAnchorEl1(null);
  };

  const openFilter = Boolean(anchorEl1);
  const idFilter = openFilter ? 'simple-popover-1' : undefined;

  React.useEffect(() => {
    dispatch(getAllLocationWithLimitedData());
  }, []);

  React.useEffect(() => {
    setSelectedCity(storeSelectedCity ?? []);
  }, [storeSelectedCity]);

  React.useEffect(() => {
    setSelectedZone(storeSelectedZone ?? []);
  }, [storeSelectedZone]);

  React.useEffect(() => {
    setSelectedSite(storeSelectedSite ?? []);
  }, [storeSelectedSite]);

  React.useEffect(() => {
    setSelectedRegion(storeSelectedRegion ?? []);
  }, [storeSelectedRegion]);

  React.useEffect(() => {
    setSelectedVechile(storeSelectedVechile ?? []);
  }, [storeSelectedVechile]);

  React.useEffect(() => {
    setSelectedType(selectContainerTypeOptions);
  }, [selectContainerTypeOptions]);

  React.useEffect(() => {
    setSelectedDriver(selectedDriverClass);
  }, [selectedDriverClass]);

  React.useEffect(() => {
    setSelectedVehicleType(
      vehicleTypeOptions.filter((el) =>
        storeSelectedVehicleType.includes(el?.name)
      ) ?? []
    );
  }, [storeSelectedVehicleType]);
  React.useEffect(() => {
    setSelectedVehicleWeight(
      vehicleTypeWeightOptions.filter((el) =>
        storeSelectedVehicleWeight.includes(el?.name)
      ) ?? []
    );
  }, [storeSelectedVehicleWeight]);
  React.useEffect(() => {
    setSelectedEntrancePoint(
      Locations.filter((el) =>
        storeSelectedEntrancePoint.includes(el?.name)
      ).map((d) => ({ ...d, name: d?.name, value: d?.name })) ?? []
    );
  }, [storeSelectedEntrancePoint]);
  React.useEffect(() => {
    setSelectedExitPoint(
      Locations.filter((el) => storeSelectedExitPoint.includes(el?.name)).map(
        (d) => ({ ...d, name: d?.name, value: d?.name })
      ) ?? []
    );
  }, [storeSelectedExitPoint]);

  const handleChange = (value, name) => {
    console.log('cardEvent', value);

    if (name === 'selectCity') {
      setSelectedCity(typeof value === 'string' ? value.split(',') : value);
    }
    if (name === 'selectZone') {
      setSelectedZone(typeof value === 'string' ? value.split(',') : value);
    }
    if (name === 'selectSite') {
      setSelectedSite(typeof value === 'string' ? value.split(',') : value);
    }
    if (name === 'selectRegion') {
      setSelectedRegion(typeof value === 'string' ? value.split(',') : value);
    }
    if (name === 'selectType') {
      setSelectedType(typeof value === 'string' ? value.split(',') : value);
    }
    if (name === 'selectVechile') {
      setSelectedVechile(typeof value === 'string' ? value.split(',') : value);
    }

    if (name === 'selectDriver') {
      setSelectedDriver(typeof value === 'string' ? value.split(',') : value);
    }

    if (name === 'selectPosition') {
      setSelectedPosition(value);
    }
    if (name === 'selectCapacity') {
      setSelectedCapacity(value);
    }
    if (name === 'selectColor') {
      setSelectedColor(value);
    }
    if (name === 'selectStatus') {
      setSelectedStatus(value);
    }
    if (name === 'selectSize') {
      setSelectedSize(value);
    }
    if (name === 'selectLiftType') {
      setSelectedLiftType(value);
    }
    if (name === 'selectSerial') {
      setSelectedSerial(value);
    }
    if (name === 'selectedVehicleType') {
      setSelectedVehicleType(value);
    }
    if (name === 'selectedVehicleWeight') {
      setSelectedVehicleWeight(value);
    }
    if (name === 'selectedEntrancePoint') {
      setSelectedEntrancePoint(value);
    }
    if (name === 'selectedExitPoint') {
      setSelectedExitPoint(value);
    }
  };

  const handleSave = () => {
    handleCloseFilter();
    dispatch(
      setAllFilter({
        selectedCity,
        selectSerial: selectedSerial,
        selectedZone,
        selectedSite,
        selectedVechile,
        selectedRegion,
        selectedCapacityOptions:
          selectedCapacity && !!selectedCapacity.length
            ? selectedCapacity.map((e) => e?.value)
            : selectedCapacity,
        selectedEntrancePoint:
          selectedEntrancePoint && !!selectedEntrancePoint.length
            ? selectedEntrancePoint.map((e) => e?.value)
            : selectedEntrancePoint,
        selectedExitPoint:
          selectedExitPoint && !!selectedExitPoint.length
            ? selectedExitPoint.map((e) => e?.value)
            : selectedExitPoint,
        selectedVehicleType:
          selectedVehicleType && !!selectedVehicleType.length
            ? selectedVehicleType.map((e) => e?.value)
            : selectedVehicleType,
        selectedVehicleWeight:
          selectedVehicleWeight && !!selectedVehicleWeight.length
            ? selectedVehicleWeight.map((e) => e?.value)
            : selectedVehicleWeight
      })
    );

    dispatch(filterReport());
  };
  const handleResetFilter = () => {
    setSelectedCity([]);
    setSelectedZone([]);
    setSelectedVechile([]);
    setSelectedDriver([]);
    setSelectedSite([]);
    setSelectedRegion([]);
    setSelectedType([]);
    setSelectedCapacity([]);
    setSelectedColor([]);
    setSelectedLiftType([]);
    setSelectedSize([]);
    setSelectedStatus([]);
    setSelectedPosition([]);
    setSelectedSerial([]);
    setSelectedContainerFullness([]);
    setSelectedContainerType([]);
    setSelectedVehicleType([]);
    setSelectedVehicleWeight([]);
    setSelectedExitPoint([]);
    setSelectedEntrancePoint([]);
  };

  return (
    <div>
      {' '}
      <Button
        sx={{
          background: (theme) => theme.palette.grey2.main,
          flexDirection:
            localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row',
          marginLeft: '10px'
        }}
        startIcon={<FilterAlt />}
        onClick={handleClickFilter}
      >
        <Typography fontSize={'small'} textTransform={'capitalize'}>
          {translate('Filter')}
        </Typography>
      </Button>
      <Popover
        id={idFilter}
        open={openFilter}
        anchorEl={anchorEl1}
        onClose={handleCloseFilter}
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
        <Box sx={{ p: 1 }}>
          <Typography sx={{ p: 2 }}>{translate('Filter Option')}</Typography>
          <Box
            display="flex"
            sx={{ p: 1, maxHeight: '340px', overflow: 'auto' }}
            flexDirection={'column'}
          >
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Vehicle Filter')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectVechile"
                value={selectedVechile}
                onChange={(e, value) => handleChange(value, 'selectVechile')}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'transparent'
                        }
                      }
                    }}
                  />
                )}
                getOptionLabel={(option) => option}
                options={vechiles}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Vehicle Types')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectedVehicleType"
                value={selectedVehicleType}
                onChange={(e, value) =>
                  handleChange(value, 'selectedVehicleType')
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'transparent'
                        }
                      }
                    }}
                  />
                )}
                getOptionLabel={(option) => option.value}
                options={vehicleTypeOptions}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>

            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Weight Type')}</FormLabel>
              {console.log(
                'vehicleTypeWeightOptions',
                vehicleTypeWeightOptions
              )}
              <Autocomplete
                single
                displayEmpty
                name="selectedVehicleWeight"
                value={selectedVehicleWeight[0]}
                onChange={(e, value) =>
                  handleChange([value], 'selectedVehicleWeight')
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'transparent'
                        }
                      }
                    }}
                  />
                )}
                getOptionLabel={(option) => option.value}
                options={vehicleTypeWeightOptions}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Entrance Points')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectedEntrancePoint"
                value={selectedEntrancePoint}
                onChange={(e, value) =>
                  handleChange(value, 'selectedEntrancePoint')
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'transparent'
                        }
                      }
                    }}
                  />
                )}
                getOptionLabel={(option) => option.value}
                options={Locations.map((el) => ({
                  ...el,
                  name: el?.name,
                  value: el?.name
                }))}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Exit Points')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectedExitPoint"
                value={selectedExitPoint}
                onChange={(e, value) =>
                  handleChange(value, 'selectedExitPoint')
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'transparent'
                        }
                      }
                    }}
                  />
                )}
                getOptionLabel={(option) => option.value}
                options={Locations.map((el) => ({
                  ...el,
                  name: el?.name,
                  value: el?.name
                }))}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>

            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Select City')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectCity"
                value={selectedCity}
                onChange={(e, value) => handleChange(value, 'selectCity')}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'transparent'
                        }
                      }
                    }}
                  />
                )}
                getOptionLabel={(option) => option}
                options={destinations ? destinations : []}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Select Zone')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectZone"
                value={selectedZone}
                onChange={(e, value) => handleChange(value, 'selectZone')}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'transparent'
                        }
                      }
                    }}
                  />
                )}
                getOptionLabel={(option) => option}
                options={zones ? zones : []}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Select Region')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectRegion"
                value={selectedRegion}
                onChange={(e, value) => handleChange(value, 'selectRegion')}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'transparent'
                        }
                      }
                    }}
                  />
                )}
                getOptionLabel={(option) => option}
                options={Region ? Region?.map((el) => el?.name) : []}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Select Site')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectSite"
                value={selectedSite}
                onChange={(e, value) => handleChange(value, 'selectSite')}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'transparent'
                        }
                      }
                    }}
                  />
                )}
                getOptionLabel={(option) => option}
                options={Sites ? Sites?.map((el) => el?.name) : []}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Box sx={{ flexGrow: 1 }} />
            <Button
              variant="text"
              size="sm"
              color="primary"
              aria-label="Explore Bahamas Islands"
              sx={{ ml: 'auto' }}
              onClick={handleResetFilter}
            >
              {translate('Reset')}
            </Button>
            <Button
              variant="contained"
              size="sm"
              color="primary"
              aria-label="Explore Bahamas Islands"
              sx={{ ml: 'auto', fontWeight: 600 }}
              onClick={handleSave}
            >
              {translate('Apply')}
            </Button>
          </Box>
        </Box>
      </Popover>
    </div>
  );
}

export default ReportFilter;
