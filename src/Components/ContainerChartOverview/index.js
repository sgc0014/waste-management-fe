


import { useDispatch, useSelector } from 'react-redux';
import DoughnutChart from '../DoughnutChart';
import MultilevelPieChart from '../MultilevelChart';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { isArray } from 'lodash';
import { setAllFilter } from '../../Redux/Action/filterAction';

// Resolves charts dependancy



export default function ContainerChartOverview(props) {
  const { type = "doughnut", } = props
  const dispatch = useDispatch()
  const { dashboardType, dateMode, selectedDate: { dateFrom, dateTo }, containerGroupOptions, selectedContainerGroup, loading } = useSelector(state => state.filterReducer)

  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedGroup, setSelectedGroup] = useState(null)

  const [categoryMode, setCategoryMode] = useState(false)
  const [groupMode, setGroupMode] = useState(false)


  useEffect(() => {
    if (dateMode) {

      setCategoryMode(false)
      setGroupMode(false)

    } else {
      if (dashboardType === 'containerGroup') {

        setGroupMode(true)

      } else {

        setCategoryMode(true)
      }

    }
  }, [dateMode])

  useEffect(() => {
    if (groupMode) {
      setCategoryMode(false)
    } else {
      setCategoryMode(true)

    }
  }, [groupMode,])

  useEffect(() => {
    if (selectedGroup) {
      setGroupMode(false)

    } else {
      if (dashboardType === 'containerGroup') {

        setGroupMode(true)

      }

    }
  }, [selectedGroup])


  useEffect(() => {
    console.log('selectedContainerGroup', selectedContainerGroup)
    if (!!selectedContainerGroup.length && selectedContainerGroup.length === 1) {
      setSelectedGroup(selectedContainerGroup[0])
    } else {
      setSelectedGroup(null)
    }
  }, [selectedContainerGroup, loading])

  useEffect(() => {
    if (selectedCategory) {
      setCategoryMode(false)
    } else {
      setCategoryMode(true)

    }
  }, [selectedCategory])

  useEffect(() => {
    if (dashboardType !== 'containerGroup') {
      setGroupMode(false)
    }
  }, [dashboardType])




  const getDateRange = () => {
    const diff = moment(dateTo).diff(moment(dateFrom), 'days') <= 30 ? moment(dateTo).diff(moment(dateFrom), 'days') : 30
    let arr = [{ LABEL: moment(dateFrom).format('YYYY-MM-DD'), VALUE: 1, color: '#49ccff' }]
    for (let index = 1; index < diff; index++) {
      arr.push({ LABEL: moment(arr.length === 1 ? dateFrom : arr[arr.length - 1].LABEL).add(1, 'days').format('YYYY-MM-DD'), VALUE: 1, color: '#49ccff' })
    }
    arr.push({ LABEL: moment(dateTo).format('YYYY-MM-DD'), VALUE: 1, color: '#49ccff' })
    return arr
  }

  const getGroupRange = () => {
    const group = !!selectedContainerGroup.length ? containerGroupOptions.filter(el => selectedContainerGroup.includes(el?.name)) : containerGroupOptions

    return group.map(data => ({
      LABEL: data?.name, VALUE: 1, color: '#49ccff'
    }))

  }


  const dateRange = dateMode && getDateRange()

  const getCategory = props.data && categoryMode && props.data.map(el => ({ LABEL: el?.LABEL, VALUE: el?.VALUE, color: '#49ccff' }))

  let selectedCatgoryValue = props.data && selectedCategory && !categoryMode && props.data.find(el => el?.LABEL === selectedCategory)

  const getValue = selectedCatgoryValue ? selectedCatgoryValue.category.map(el => ({ ...el, color: '#49ccff' })) : []

  console.log('categoryMode', categoryMode, 'selectedCategory', selectedCategory, 'groupMode', groupMode, 'selectedGroup', selectedGroup, 'dateMode', dateMode, (dateMode && dateFrom !== dateTo) ? dateRange : groupMode ? getGroupRange() : categoryMode ? getCategory : getValue)
  return (
    <DoughnutChart
      {...props}
      data={(dateMode && dateFrom !== dateTo) ? dateRange : groupMode ? getGroupRange() : categoryMode ? getCategory : getValue}
      selectedCategory={selectedCategory}
      selectedGroup={selectedGroup}
      containerGroupMode={groupMode}
      specialDateMode={(dateMode && dateFrom !== dateTo)}
      categoryMode={categoryMode}
      dataMode={!dateMode && !categoryMode && selectedCategory}
      name={'dateFrom'}
      handleClickGroup={(label) => {
        console.log('label2', label)
        setSelectedGroup(label)


      }}

      handleClickCategory={(label) => {
        console.log('label1', label)

        setSelectedCategory(label)
        setCategoryMode(false)
      }}
      handleDataModeClick={() => {
        console.log('dashboardTypedashboardType', dashboardType)
        if (dashboardType !== 'containerGroup') {
          setCategoryMode(false)

          setGroupMode(true)
        } else {
          setCategoryMode(true)
          setGroupMode(false)

        }
        setSelectedCategory(null)
        setSelectedGroup(null)
        dispatch(setAllFilter({
          selectedContainerGroup: []
        }))

      }}
    />
  );
}
