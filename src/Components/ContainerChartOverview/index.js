


import { useSelector } from 'react-redux';
import DoughnutChart from '../DoughnutChart';
import MultilevelPieChart from '../MultilevelChart';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { isArray } from 'lodash';

// Resolves charts dependancy



export default function ContainerChartOverview(props) {
  const { type = "doughnut", } = props
  const { dashboardType, dateMode, selectedDate: { dateFrom, dateTo } } = useSelector(state => state.filterReducer)

  const [selectedCategory, setSelectedCategory] = useState(null)
  const [categoryMode, setCategoryMode] = useState(false)

  useEffect(() => {
    if (dateMode) {
      setCategoryMode(false)
    } else {
      setCategoryMode(true)

    }
  }, [dateMode])

  useEffect(() => {
    if (selectedCategory) {
      setCategoryMode(false)
    } else {
      setCategoryMode(true)

    }
  }, [selectedCategory])




  const getDateRange = () => {
    const diff = moment(dateTo).diff(moment(dateFrom), 'days') <= 30 ? moment(dateTo).diff(moment(dateFrom), 'days') : 30
    let arr = [{ LABEL: moment(dateFrom).format('YYYY-MM-DD'), VALUE: 1, color: '#49ccff' }]
    for (let index = 1; index < diff; index++) {
      arr.push({ LABEL: moment(arr.length === 1 ? dateFrom : arr[arr.length - 1].LABEL).add(1, 'days').format('YYYY-MM-DD'), VALUE: 1, color: '#49ccff' })
    }
    arr.push({ LABEL: moment(dateTo).format('YYYY-MM-DD'), VALUE: 1, color: '#49ccff' })
    return arr
  }
  const dateRange = dateMode && getDateRange()

  const getCategory = props.data && categoryMode && props.data.map(el => ({ LABEL: el?.LABEL, VALUE: el?.VALUE, color: '#49ccff' }))

  let selectedCatgoryValue = props.data && selectedCategory && !categoryMode && props.data.find(el => el?.LABEL === selectedCategory)

  const getValue = selectedCatgoryValue ? selectedCatgoryValue.category.map(el => ({ ...el, color: '#49ccff' })) : []

  console.log('selectedCatgoryValue', selectedCatgoryValue, selectedCategory, (dateMode && dateFrom !== dateTo), categoryMode, dateMode)
  return (
    <DoughnutChart
      {...props}
      data={(dateMode && dateFrom !== dateTo) ? dateRange : categoryMode ? getCategory : getValue}
      specialDateMode={(dateMode && dateFrom !== dateTo)}
      categoryMode={categoryMode}
      dataMode={!dateMode && !categoryMode && selectedCategory}
      name={'dateFrom'}
      handleClickCategory={(label) => {
        console.log('label', label)
        setSelectedCategory(label)
      }}
      handleDataModeClick={() => {
        setCategoryMode(true)
        setSelectedCategory(null)
      }}
    />
  );
}
