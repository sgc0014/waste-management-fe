import { Tab, Tabs } from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import Filter from './Filter';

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
        <Filter
          activeTab={activeTab} setActiveTab={setActiveTab}

          expand={expand} toggleExpand={toggleExpand} />
      </div>
      <div role="tabpanel" hidden={navValue !== 1}>
        item 2
      </div>
    </Box>
  )
}

export default MainTab