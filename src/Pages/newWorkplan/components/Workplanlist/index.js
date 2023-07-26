import {
  Card
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  onSelectCurrentWorkplan,
  setWorkplanAllFilter
} from '../../../../Redux/Action/workplanAction'




import { fetchWorkplan } from '@/Redux/Action/newWorkplanAction'
import WorkplanList from './WorkplanList'
import WorkpanListHeader from './WorkplanListHeader'



function WorkpanReportList({ setWorkplanMode }) {


  const { cityData } = useSelector(state => state.workplanReducer)
  const [search, setSearch] = useState('')

  const [selectedCity, setSelectedCity] = useState([])
  const [selectedStatus, setSelectedStatus] = useState([])
  console.log('location', cityData)

  const dispatch = useDispatch()


  useEffect(() => {
    dispatch(fetchWorkplan())
  }, [])


  const handleChange = (event, value) => {

    dispatch(setWorkplanAllFilter({
      page: value
    }))

    dispatch(fetchWorkplan())


  }



  const handleSelectWorkplan = workplan => {
    dispatch(onSelectCurrentWorkplan(workplan))
  }


  return (
    <Card sx={{ height: '100%' }}>
      <WorkpanListHeader
        selectedCity={selectedCity}
        search={search}
        setSearch={setSearch}
        setSelectedCity={setSelectedCity}
        cityData={cityData}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
      />
      <WorkplanList
        handleSelectWorkplan={handleSelectWorkplan}
        handleChange={handleChange}
      />


    </Card>
  )
}



export default WorkpanReportList
