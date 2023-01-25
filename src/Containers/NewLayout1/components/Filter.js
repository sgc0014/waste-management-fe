import { Divider } from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import What from './What'
import When from './When'
import Where from './Where'
import styles from "../layout.module.css";
import { useDispatch } from 'react-redux'
import { resetFilterAndFilter } from '../../../Redux/Action/filterAction'
import { useLocation } from 'react-router-dom'
import moment from 'moment'


function Filter({ expand, toggleExpand,
  activeTab, setActiveTab,

}) {
  const dispatch = useDispatch()
  const router = useLocation()

  const [stateSelectedDate, setStateSelectedDate] = useState(
    {
      name: '2023',
      dateFrom: moment('2023-01-01').startOf('year').format('YYYY-MM-DD'),
      dateTo: moment('2023-01-01').endOf('year').format('YYYY-MM-DD')
    }
  );
  const [stateSelectedRange, setStateSelectedRange] = useState(
    {
      name: 'Last Year'
    }
  );

  const [selectedCity, setSelectedCity] = useState([])
  const [selectedZone, setSelectedZone] = useState([])
  const [selectedVechile, setSelectedVechile] = useState([])



  const handleReset = () => {
    setSelectedCity([])
    setSelectedZone([])
    setSelectedVechile([])

    dispatch(resetFilterAndFilter(router))
    toggleExpand()
  }
  return (
    <Box
      border={'1px solid #EBEBEB'}
      borderRadius={'40px'}
      bgcolor='#EBEBEB'
      p={'7px'}
      boxShadow={'0 0 0 1px rgb(0 0 0 / 4%), 0 8px 16px rgb(0 0 0 / 15%)'}
      display={'flex'} alignItems={'center'} gridGap={'22px'} mt={'33px'}>
      <Where expand={expand} toggleExpand={toggleExpand}
        activeTab={activeTab} setActiveTab={setActiveTab}
        handleReset={handleReset}
        selectedCity={selectedCity} setSelectedCity={setSelectedCity}
        selectedZone={selectedZone} setSelectedZone={setSelectedZone}
        selectedVechile={selectedVechile} setSelectedVechile={setSelectedVechile}

      />
      <Divider className={styles.divider} />

      <When expand={expand} toggleExpand={toggleExpand}
        activeTab={activeTab} setActiveTab={setActiveTab}
        handleReset={handleReset}
        stateSelectedDate={stateSelectedDate} setStateSelectedDate={setStateSelectedDate}
        stateSelectedRange={stateSelectedRange} setStateSelectedRange={setStateSelectedRange}


      />
      <Divider className={styles.divider} />

      <What expand={expand} toggleExpand={toggleExpand}
        activeTab={activeTab} setActiveTab={setActiveTab}
        handleReset={handleReset}
        stateSelectedDate={stateSelectedDate} setStateSelectedDate={setStateSelectedDate}
        stateSelectedRange={stateSelectedRange} setStateSelectedRange={setStateSelectedRange}
        selectedCity={selectedCity}
        selectedZone={selectedZone}
        selectedVechile={selectedVechile}


      />
      <Divider className={styles.divider} />


    </Box>
  )
}

export default Filter