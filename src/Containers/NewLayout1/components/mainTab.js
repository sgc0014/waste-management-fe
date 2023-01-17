import { Button, Tab, Tabs } from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import Filter from './Filter';
import { Favorite, FavoriteOutlined } from '@mui/icons-material';

function MainTab({ toggleExpand, expand
  ,
  activeTab, setActiveTab,
}) {
  const [navValue, setNavValue] = useState(0);
  const handleChange = (event, newValue) => {
    if (newValue === 1) {
      setActiveTab('')

    } else {
      setActiveTab('where')

    }
    setNavValue(newValue);


  };
  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      gridGap={'26px'}

    >
      <Box

        display={'flex'} justifyContent={'center'} gridGap={'32px'}>
        <Tabs value={navValue} onChange={handleChange}>
          <Tab label="Specifications" color='black' />
          {/* <Tab label="Name" /> */}
        </Tabs>
      </Box>
      <div role="tabpanel" hidden={navValue !== 0}>
        <Box display={'flex'} justifyContent={'center'} alignItems={'center'} mt={'33px'} gap={'25px'}>

          <Filter
            activeTab={activeTab} setActiveTab={setActiveTab}

            expand={expand} toggleExpand={toggleExpand} />
          <Button
            sx={{ border: '1px solid #EBEBEB', borderRadius: '40px' }}
            variant={'outlined'} color={'inherit'} startIcon={
              <FavoriteOutlined fontSize="small" sx={{ fill: 'black' }} />
            }>
            Add to Favorites
          </Button>
        </Box>
      </div>
      <div role="tabpanel" hidden={navValue !== 1}>
        item 2
      </div>
    </Box>
  )
}

export default MainTab