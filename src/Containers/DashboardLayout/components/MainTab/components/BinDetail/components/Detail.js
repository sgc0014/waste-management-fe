import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Chip,
  Button,
  Grid,
  IconButton,
  FormControl,
  Select,
  OutlinedInput,
  Checkbox,
  ListItemText,
  MenuItem,
  Tooltip
} from '@mui/material';
import { styled } from '@mui/system';
import { CheckCircle, Close } from '@mui/icons-material';

const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? theme.palette.primary.main : '#fff',
  color: active ? '#fff' : '#7E8299',
  border: active
    ? `1px solid ${theme.palette.primary.main}`
    : `1px solid black`,
  height: '36px',
  minWidth: '86px',
  '&&:hover': {
    background: active ? theme.palette.primary.main : '#fff'
  },
  '&&:focus': {
    background: active ? theme.palette.primary.main : '#fff'
  }
}));
const Typography3 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '36px'
}));
function Detail({
  selectedCity,
  selectedZone,
  selectedVechile,
  setSelectedCity,
  setSelectedZone,
  setSelectedVechile,
  selectedLocation,
  setSelectedLocation,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion,
  stateDashboardType,
  search
}) {
  const { destinations, zones, locations, dashboardType, favoriteList } =
    useSelector((state) => state.filterReducer);

  const { Cities } = useSelector((state) => state.cityReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);

  const [active, setActive] = useState('City');
  const [options, setOptions] = useState([]);
  const [activeData, setActiveData] = useState(null);

  useEffect(() => {
    setOptions([
      {
        name: 'Size',
        options: Cities,
        selected: selectedCity,
        setSelected: setSelectedCity
      },
      {
        name: 'Color',
        options: Zones,
        selected: selectedZone,
        setSelected: setSelectedZone
      },
      {
        name: 'Fullness',
        options: Region,
        selected: stateSelectedRegion,
        setSelected: setSelectedRegion
      },
      {
        name: 'Left Status',
        options: Sites,
        selected: stateSelectedSite,
        setSelected: setSelectedSite
      },
      {
        name: 'Left Type',
        options: Sites,
        selected: stateSelectedSite,
        setSelected: setSelectedSite
      }
    ]);
  }, [selectedCity, selectedZone, stateSelectedSite, stateSelectedRegion]);

  useEffect(() => {
    setActiveData(options.find((el) => el?.name === active));
  }, [active, options]);
  console.log('activeData', activeData);

  return (
    <Box>
      <Box
        display="flex"
        alignItems="center"
        gap={'5px'}
        maxWidth={'100%'}
        overflow="auto"
        paddingBottom={'21px'}
        margin={'12px 0'}
      >
        {options.map((d) => (
          <StyledChip
            label={d?.name}
            active={active === d?.name}
            onClick={() => {
              setActive(d?.name);
            }}
          />
        ))}
      </Box>
      <Box>
        <Box
          display={'flex'}
          flexWrap={'wrap'}
          alignItems={'center'}
          gap={'8px'}
          maxHeight={'189px'}
          overflow={'auto'}
          maxWidth={'820px'}
        >
          {/* {activeData &&
            activeData.options &&
            activeData?.options
              .filter((el) =>
                el?.name?.toLowerCase().includes(search.toLowerCase())
              )
              .map((item) => {
                let selected = activeData.selected;
                let setSelected = activeData.setSelected;
                return (
                  <Box key={item?.id} sx={{ cursor: 'pointer' }}>
                    <Box
                      display="flex"
                      justifyContent={'center'}
                      alignItems="center"
                      width="94px"
                      borderRadius={'12px'}
                      height="94px"
                      bgcolor="#F8F8F8"
                      position="relative"
                      margin={'0 auto'}
                      sx={{
                        border: selected?.includes(item?.name)
                          ? '1px solid '
                          : 'none',
                        borderColor: selected?.includes(item?.name)
                          ? 'success.main'
                          : 'none'
                      }}
                      onClick={() => {
                        console.log('selected', selected, item);
                        if (selected?.includes(item?.name)) {
                          setSelected(
                            selected.filter((name) => name !== item?.name)
                          );
                        } else {
                          setSelected([...selected, item?.name]);
                        }
                      }}
                    >
                      <Typography3
                        color={
                          selected?.includes(item?.name)
                            ? 'success.main'
                            : 'black'
                        }
                        variant="body1"
                      >
                        {item?.name.slice(0, 2).toUpperCase()}
                      </Typography3>
                      {selected?.includes(item?.name) && (
                        <CheckCircle
                          sx={{
                            color: 'success.main',
                            position: 'absolute',
                            bottom: '6px',
                            right: '4px'
                          }}
                        />
                      )}
                      {selected?.includes(item?.name) && (
                        <IconButton
                          sx={{
                            position: 'absolute',
                            top: '2px',
                            right: '2px',
                            bgcolor: '#E6E6E6'
                          }}
                        >
                          <Close
                            sx={{
                              color: 'text.primary',
                              fontSize: '12px'
                            }}
                          />
                        </IconButton>
                      )}
                    </Box>
                    <Tooltip title={item.name}>
                      <Typography
                        color={
                          selected?.includes(item) ? 'success.main' : 'black'
                        }
                        sx={{
                          fontSize: '12px',
                          maxWidth: '97px',
                          margin: '0 auto'
                        }}
                      >
                        {item?.name?.slice(0, 13)}{' '}
                        {item?.name.length >= 13 ? '...' : ''}
                      </Typography>
                    </Tooltip>
                  </Box>
                );
              })} */}
        </Box>
      </Box>
    </Box>
  );
}

export default Detail;
