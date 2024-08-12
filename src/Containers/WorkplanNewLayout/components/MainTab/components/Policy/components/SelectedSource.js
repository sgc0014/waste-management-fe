import React, { useState } from 'react';
import { Box, Typography, TextField, InputAdornment } from '@mui/material';
import { styled } from '@mui/system';

import { Search } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

const Typography1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600
}));
const SelectedSource = ({
  stateDashboardType,
  setStateDashboardType,
   origin
}) => {

  const {t:translate} = useTranslation()

  const onSetDashboard = (data) => {
    // setStateDashboardType(data);
  };
  console.log('origin',origin,stateDashboardType)
  return (
    <Box minWidth={'auto'}>
      <Box display={'flex'} alignItems={'center'} gap={'10px'} mb={'15px'}>
        <Typography1>{translate('Waste Origin')}</Typography1>
        
      </Box>
      <Box display={'flex'} alignItems={'center'} gap={'10px'}>
        { origin && origin.filter(d => d?.type === stateDashboardType).map((data) => (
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
        onSetDashboard(data?.type);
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
            wordSpacing:data?.type === 'crane' || (data?.type === 'input3' && localStorage.getItem('language') === 'he') ? '22px': 'unset'
          }}
          fontWeight={600}
        >
          {title}
        </Typography>
      </Box>
    </Box>
  );
};

export default SelectedSource;
