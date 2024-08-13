import React, { useState } from 'react';
import { Box, Typography, TextField, InputAdornment } from '@mui/material';
import { styled } from '@mui/system';

import { Search } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const Typography1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600
}));
const SourceOrigin = ({
  setCurrentTab,
  title,
  active,
  currentTab,
  stateDashboardType,
  setStateDashboardType,
  search,
  setSearch,
  origin
}) => {
  const {t:translate} = useTranslation()


  const onSetDashboard = (data) => {
    setStateDashboardType(data);
  };
  return (
    <Box minWidth={'775px'}>
      <Box display={'flex'} alignItems={'center'} gap={'10px'} mb={'15px'}>
        <Typography1>{translate('Select Waste Origin')}(5)</Typography1>
        <TextField
          sx={{ maxWidth: '160px' }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            style: {
              height: '33px'
            }
          }}
          placeholder={translate('Search')}
        />
      </Box>
      <Box display={'flex'} alignItems={'center'} gap={'10px'}>
        { origin && origin.map((data) => (
          <ParentCard
            title={translate(data?.title)}
            img={data?.img}
            data={data}
            onSetDashboard={onSetDashboard}
            stateDashboardType={stateDashboardType}
          />
        ))}
      </Box>
      <Box mt={'8px'}>
        <Typography fontSize={'13px'} color="grey1.main">
          {translate('Selected')}: {`${translate(origin.find((el) => el?.type === stateDashboardType)?.name)}`}
        </Typography>
      </Box>
    </Box>
  );
};
const ParentCard = ({
  onSetDashboard,
  title,
  img,
  data,
  stateDashboardType
}) => {
  return (
    <Box
      display={'flex'}
      alignItems={'end'}
      justifyContent={'center'}
      width={'147px'}
      height={'147px'}
      bgcolor={'#EEEEEE'}
      onClick={() => {
        if(data?.id === 'SMART_DUMPSTERS' || data?.id === 'COMMERCIAL_DUMPSTER'){

          onSetDashboard(data?.type);
        }else{
          toast.info('Currently we only support smart dumpsters and commercial dumpster.')
        }
      }}
      position={'relative'}
      borderRadius={'8px'}
      sx={{
        cursor: 'pointer',
        opacity: data?.type === stateDashboardType ? 1 : 0.5
      }}
    >
      <img
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        src={img}
        alt={title}
      />
      <Box
        position={'absolute'}
        bgcolor={'#fff'}
        padding={'7px'}
        borderRadius={'10px'}
        left={localStorage.getItem('language') === 'he' ? '0': '6px'}
        right={localStorage.getItem('language') === 'he' ? '6px': '0'}
        
        bottom={'6px'}
        width={'116px'}
      >
        <Typography
          sx={{
            color: 'black',
            fontSize: '13px',
            wordSpacing:data?.type === 'crane' || (data?.type === 'input3' && localStorage.getItem('language') === 'he') ? 'unset': 'unset'
          }}
          fontWeight={600}
        >
          {title}
        </Typography>
      </Box>
    </Box>
  );
};

export default SourceOrigin;
