import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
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
import { setFilterControl } from '@/Redux/Action/filterAction';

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
const Typography1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600
}));
const Typography3 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '36px'
}));
function Destinations({
  stateDashboardType,
  search,
  stateGroupBy,
  setStateGroupBy
}) {
  const dispatch = useDispatch();
  const {
    filterBy,
    input3FilterBy,
    truckWeightFilterBy,
    containerFilterBy,
    filterControl: {
      average,
      totalVechile,
      vechilePerformance,
      driverPerformance
    }
  } = useSelector((state) => state.filterReducer);

  const [active, setActive] = useState('Geographic Analysis');

  const filterByList =
    stateDashboardType === 'truck'
      ? filterBy
      : stateDashboardType === 'input3'
      ? input3FilterBy
      : stateDashboardType === 'weightDisposal'
      ? truckWeightFilterBy
      : containerFilterBy;

  const [options, setOptions] = useState([
    { name: 'Geographic Analysis', value: 'geographic' },
    { name: 'Vehicle/Track Analysis', value: 'vehicle' }
  ]);
  const [activeData, setActiveData] = useState({
    name: 'Geographic Analysis',
    value: 'geographic'
  });

  useEffect(() => {
    setActiveData(options.find((el) => el?.name === active));
  }, [active, options]);
  console.log('activeData', activeData);

  const measureOptions = [
    {
      name: 'average',
      value: average,
      label: 'Average'
    },
    {
      name: 'totalVechile',
      value: totalVechile,
      label: 'Total Vehicle'
    },
    {
      name: 'vechilePerformance',
      value: vechilePerformance,
      label: 'Vehicle Performance'
    }
  ];
  const measureOptions1 = [
    {
      name: 'average',
      value: average,
      label: 'Average'
    },

    {
      name: 'driverPerformance',
      value: driverPerformance,
      label: 'Driver Performance'
    },
    {
      name: 'vechilePerformance',
      value: vechilePerformance,
      label: 'Vehicle Performance'
    }
  ];

  return (
    <Box>
      <Box margin={'12px 0'}>
        <Typography1>Data View</Typography1>
      </Box>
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
          {filterByList
            .filter(
              (el) =>
                el?.name?.toLowerCase().includes(search.toLowerCase()) &&
                (active !== 'Geographic Analysis'
                  ? el?.name.includes('Vehicle')
                  : !el?.name.includes('Vehicle'))
            )
            .map((item) => {
              let selected = stateGroupBy?.name === item?.name;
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
                      border: selected ? '1px solid ' : 'none',
                      borderColor: selected ? 'success.main' : 'none'
                    }}
                    onClick={() => {
                      setStateGroupBy(item);
                    }}
                  >
                    <Typography3
                      color={selected ? 'success.main' : 'black'}
                      variant="body1"
                    >
                      {item?.name.slice(0, 2).toUpperCase()}
                    </Typography3>
                    {selected && (
                      <CheckCircle
                        sx={{
                          color: 'success.main',
                          position: 'absolute',
                          bottom: '6px',
                          right: '4px'
                        }}
                      />
                    )}
                    {selected && (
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
                      color={selected ? 'success.main' : 'black'}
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
            })}
        </Box>
      </Box>
      <Box>
        <Box margin={'12px 0'}>
          <Typography1>Analysis Type</Typography1>
        </Box>
        <Box display="flex" alignItems="center" gap={'5px'}>
          {stateDashboardType === 'container'
            ? measureOptions1.map((option) => (
                <StyledChip
                  label={option.label}
                  active={option.value}
                  onClick={() => {
                    dispatch(
                      setFilterControl({
                        [option.name]: !option.value
                      })
                    );
                  }}
                />
              ))
            : measureOptions.map((option) => (
                <StyledChip
                  label={option.label}
                  active={option.value}
                  onClick={() => {
                    dispatch(
                      setFilterControl({
                        [option.name]: !option.value
                      })
                    );
                  }}
                />
              ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Destinations;
