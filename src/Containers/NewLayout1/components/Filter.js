import { Divider } from '@mui/material'
import { Box } from '@mui/system'
import React, { useEffect, useState } from 'react'
import What from './What'
import When from './When'
import Where from './Where'
import styles from "../layout.module.css";
import { useDispatch, useSelector } from 'react-redux'
import { resetFilterAndFilter } from '../../../Redux/Action/filterAction'
import { useLocation } from 'react-router-dom'
import moment from 'moment'


function Filter({ expand, toggleExpand,
  activeTab, setActiveTab,

}) {
  const dispatch = useDispatch()
  const { selectedCity, selectedZone, selectedVechile, selectedRange, selectedDate, selectedMeasures } = useSelector((state) => state.filterReducer);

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

  const [stateSelectedCity, setSelectedCity] = useState([])
  const [stateSelectedZone, setSelectedZone] = useState([])
  const [stateSelectedVechile, setSelectedVechile] = useState([])
  const [stateSelectedMeasure, setSelectedMeasure] = useState([])


  useEffect(() => {
    setSelectedCity(selectedCity)
  }, [selectedCity])

  useEffect(() => {
    setSelectedCity(selectedZone)
  }, [selectedZone])

  useEffect(() => {
    setSelectedCity(selectedVechile)
  }, [selectedVechile])

  useEffect(() => {
    setStateSelectedRange(selectedRange)
  }, [selectedRange])

  useEffect(() => {
    setStateSelectedDate(selectedDate)
  }, [selectedDate])
  
  useEffect(() => {
    setSelectedMeasure(selectedMeasures)
  }, [selectedMeasures])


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
        selectedCity={stateSelectedCity} setSelectedCity={setSelectedCity}
        selectedZone={stateSelectedZone} setSelectedZone={setSelectedZone}
        selectedVechile={stateSelectedVechile} setSelectedVechile={setSelectedVechile}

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
        selectedCity={stateSelectedCity}
        selectedZone={stateSelectedZone}
        selectedVechile={stateSelectedVechile}
        stateSelectedMeasure={stateSelectedMeasure} setSelectedMeasure={setSelectedMeasure}


      />
      <Divider className={styles.divider} />


    </Box>
  )
}

export default Filter