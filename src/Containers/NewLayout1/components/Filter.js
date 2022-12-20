import { Divider } from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'
import What from './What'
import When from './When'
import Where from './Where'
import styles from "../layout.module.css";
import { useDispatch } from 'react-redux'
import { resetFilterAndFilter } from '../../../Redux/Action/filterAction'
import { useLocation } from 'react-router-dom'


function Filter({ expand, toggleExpand,
  activeTab, setActiveTab,

}) {
  const dispatch = useDispatch()
  const router = useLocation()
  const handleReset = () => {
    dispatch(resetFilterAndFilter(router))
    toggleExpand()
  }
  return (
    <Box
      border={'1px solid #EBEBEB'}
      borderRadius={'40px'}
      bgcolor='#EBEBEB'
      p={'7px'}
      boxShadow={' 0px 4px 6px rgba(0, 0, 0, 0.04)'}
      display={'flex'} alignItems={'center'} gridGap={'22px'} mt={'33px'}>
      <Where expand={expand} toggleExpand={toggleExpand}
        activeTab={activeTab} setActiveTab={setActiveTab}
        handleReset={handleReset}
      />
      <Divider className={styles.divider} />

      <When expand={expand} toggleExpand={toggleExpand}
        activeTab={activeTab} setActiveTab={setActiveTab}
        handleReset={handleReset}
      />
      <Divider className={styles.divider} />

      <What expand={expand} toggleExpand={toggleExpand}
        activeTab={activeTab} setActiveTab={setActiveTab}
        handleReset={handleReset}
      />
      <Divider className={styles.divider} />


    </Box>
  )
}

export default Filter