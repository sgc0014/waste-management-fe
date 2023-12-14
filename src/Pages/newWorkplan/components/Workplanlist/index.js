import {
  Card
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchWorkplan,
  setWorkplanAllFilter
} from '../../../../Redux/Action/workplanAction'




import WorkplanList from './WorkplanList'
import WorkpanListHeader from './WorkplanListHeader'
import { allCustomersList } from '@/Redux/Action/userAction'
import { useNavigate } from 'react-router-dom'



function WorkpanReportList({ setWorkplanMode }) {


  const { cityData } = useSelector(state => state.workplanReducer)

  const [search, setSearch] = useState('')

  const [selectedCity, setSelectedCity] = useState([])
  const [selectedStatus, setSelectedStatus] = useState([])
  console.log('location', cityData)

  const dispatch = useDispatch()






  const handleChange = (event, value) => {

    dispatch(setWorkplanAllFilter({
      page: value - 1
    }))

    dispatch(fetchWorkplan())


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
        handleChange={handleChange}
      />


    </Card>
  )
}



export default WorkpanReportList
