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
import { useDispatch, useSelector } from 'react-redux';
import {
  filterReport,
  filterStart,
  setAllFilter
} from '@/Redux/Action/filterAction';
import { useTranslation } from 'react-i18next';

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
    selectBinPositionOptions,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectLiftStatusOptions,
    selectLiftTypeOptions,
    selectedCapacityOptions,
    dashboardType,
    input2Vechiles,
    input4Vechiles,
    truckWeightVechiles
  } = useSelector((state) => state.filterReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);

  const {t:translate} = useTranslation()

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

  const handleClickFilter = (event) => {
    setAnchorEl1(event.currentTarget);
  };

  const handleCloseFilter = () => {
    setAnchorEl1(null);
  };

  const openFilter = Boolean(anchorEl1);
  const idFilter = openFilter ? 'simple-popover-1' : undefined;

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
    setSelectedType(selectContainerTypeOptions ?? []);
  }, [selectContainerTypeOptions]);

  React.useEffect(() => {
    setSelectedDriver(selectedDriverClass ?? []);
  }, [selectedDriverClass]);

  React.useEffect(() => {
    setSelectedPosition(
      binPositionOptions.filter((el) =>
        selectBinPositionOptions.includes(el?.name)
      ) ?? []
    );
  }, [selectBinPositionOptions]);
  React.useEffect(() => {
    setSelectedCapacity(
      capacityOptions.filter((el) =>
        selectedCapacityOptions.includes(el?.name)
      ) ?? []
    );
  }, [selectedCapacityOptions]);

  React.useEffect(() => {
    setSelectedColor(
      binColorOptions.filter((el) =>
        selectBinColorOptions.includes(el?.name)
      ) ?? []
    );
  }, [selectBinColorOptions]);

  React.useEffect(() => {
    setSelectedSize(
      binSizeOptions.filter((el) => selectBinSizeOptions.includes(el?.name)) ??
        []
    );
  }, [selectBinSizeOptions]);

  React.useEffect(() => {
    setSelectedStatus(
      liftStatusOptions.filter((el) =>
        selectLiftStatusOptions.includes(el?.name)
      ) ?? []
    );
  }, [selectLiftStatusOptions]);

  React.useEffect(() => {
    setSelectedLiftType(
      liftTypeOptions.filter((el) =>
        selectLiftTypeOptions.includes(el?.name)
      ) ?? []
    );
  }, [selectLiftTypeOptions]);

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
  };

  const handleSave = () => {
    handleCloseFilter();
    const finalVehicleId =
    !!selectedVechile.length && !!Vehicles.length
      ? !!Vehicles.filter((d) => selectedVechile?.includes(d?.vehicle_name))
          .length &&
        Vehicles.filter((d) => selectedVechile?.includes(d?.vehicle_name)).map(
          (el) => el?.id
        )

      : [];
    dispatch(
      setAllFilter({
        selectedCity,
        selectedZone,
        selectedSite,
        selectedVechile,
        selectedRegion,
        selectedCapacityOptions:
          selectedCapacity && !!selectedCapacity.length
            ? selectedCapacity.map((e) => e?.value)
            : selectedCapacity,
        selectBinPositionOptions:
          selectedPosition && !!selectedPosition.length
            ? selectedPosition.map((e) => e?.value)
            : selectedPosition,
        selectBinColorOptions:
          selectedColor && !!selectedColor.length
            ? selectedColor.map((e) => e?.value)
            : selectedColor,
        selectBinSizeOptions:
          selectedSize && !!selectedSize.length
            ? selectedSize.map((e) => e?.value)
            : selectedSize,
        selectLiftStatusOptions:
          selectedStatus && !!selectedStatus.length
            ? selectedStatus.map((e) => e?.value)
            : selectedStatus,
        selectLiftTypeOptions:
          selectedLiftType && !!selectedLiftType.length
            ? selectedLiftType.map((e) => e?.value)
            : selectedLiftType,
        selectedVehicleId:finalVehicleId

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
                options={ input2Vechiles}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Position')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectPosition"
                value={selectedPosition}
                onChange={(e, value) => handleChange(value, 'selectPosition')}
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
                options={binPositionOptions}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Size')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectSize"
                value={selectedSize}
                onChange={(e, value) => handleChange(value, 'selectSize')}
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
                options={binSizeOptions}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Capacity')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectCapacity"
                value={selectedCapacity}
                onChange={(e, value) => handleChange(value, 'selectCapacity')}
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
                options={capacityOptions}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Color')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectColor"
                value={selectedColor}
                onChange={(e, value) => handleChange(value, 'selectColor')}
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
                options={binColorOptions}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Lift Status')}</FormLabel>
              <Autocomplete
                multiple
                displayEmpty
                name="selectStatus"
                value={selectedStatus}
                onChange={(e, value) => handleChange(value, 'selectStatus')}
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
                options={liftStatusOptions}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em>{translate('Placeholder')}</em>;
                  }

                  return selected.join(', ');
                }}
              />
            </FormControl>
            <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
              <FormLabel>{translate('Lift Type')}</FormLabel>
              <Autocomplete
                single
                displayEmpty
                name="selectLiftType"
                value={selectedLiftType[0]}
                onChange={(e, value) => handleChange([value], 'selectLiftType')}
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
                options={liftTypeOptions}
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
