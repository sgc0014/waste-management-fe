import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useSearchParams } from 'react-router-dom';


import { fetchFavoriteDashboard, fetchWasteBinMore, filterReport, filterStart, onSelectFavorite, setAllFilter } from '../Redux/Action/filterAction';

import { filterStart as filterMapStart } from '../Redux/Action/mapAction';
import moment from 'moment';

export default function useSetFilterFromQuery() {
  const dispatch = useDispatch();
  const router = useLocation()
  const {
    vechiles
  } = useSelector((state) => state.filterReducer);
  const {
    vechiles: mapVechiles
  } = useSelector((state) => state.mapReducer);

  let [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (router.pathname.includes('/workplan')) {
      if (mapVechiles.length) {
        console.log('123', mapVechiles)
        dispatch(filterMapStart());
        // dispatch(fetchWasteBinMore())
      }
    } else {
      if (vechiles.length) {
        const getDataFromQuery = (name, multiple = true, boolean = false) => {
          const data = searchParams.get(name)
          if (data || boolean) {
            if (multiple) {
              return data.split(':')
            }
            if (boolean) {
              return data === 'true' || data === null ? true : false
            }

      const queryParams = ({
        isDynamicDate: getDataFromQuery('isDynamicDate', false, true),
        isFlexible: searchParams.get('isFlexible') === 'true' ? true : false,
        selectedZone: getDataFromQuery('selectedZone'),
        selectedCity: getDataFromQuery('selectedCity'),
        selectedVechile: getDataFromQuery('selectedVechile'),
        selectedMeasures: getDataFromQuery('selectedMeasures'),
        selectBinPositionOptions: getDataFromQuery('selectBinPositionOptions'),
        selectBinColorOptions: getDataFromQuery('selectBinColorOptions'),
        selectedCapacityOptions: getDataFromQuery('selectedCapacityOptions'),
        group_by: getDataFromQuery('groupByName', false) && getDataFromQuery('groupByValue', false) ? { name: getDataFromQuery('groupByName', false), value: getDataFromQuery('groupByValue', false) } : null,
        selectedRange: getDataFromQuery('selectedRangeName', false) ? {
          name: getDataFromQuery('selectedRangeName', false),
        } : null,
        selectedDate: getDataFromQuery('selectedDateName', false) && getDataFromQuery('dateFrom', false) && getDataFromQuery('dateTo', false) ? {
          name: getDataFromQuery('selectedDateName', false),
          dateFrom: getDataFromQuery('dateFrom', false),
          dateTo: getDataFromQuery('dateTo', false),
        } : null,
        filterControl: {
          binPosition: getDataFromQuery('binPosition', false, true),
          binSize: getDataFromQuery('binSize', false, true),
          binCapacity: getDataFromQuery('binCapacity', false, true),
          binColor: getDataFromQuery('binColor', false, true),
          totalVechile: getDataFromQuery('totalVechile', false, true),
          vechilePerformance: getDataFromQuery('vechilePerformance', false, true),
          totalLifts: getDataFromQuery('totalLifts', false, true),
          totalBins: getDataFromQuery('totalBins', false, true),
          average: getDataFromQuery('average', false, true),

        },
        defaultDateTo: getDataFromQuery('defaultDateTo', false),
        defaultDateFrom: getDataFromQuery('defaultDateFrom', false),
        selectLiftStatusOptions: getDataFromQuery('selectLiftStatusOptions')
      })
      if (queryParams?.isDynamicDate && !queryParams?.isFlexible && queryParams?.selectedDate
        && !queryParams?.selectedDate?.name?.includes('Exact')) {

        //set dynamic date for last day , last 7 day last 14 days...
        let date0 = queryParams?.selectedDate?.dateFrom
        let date1 = queryParams?.selectedDate?.dateTo
        if (queryParams?.selectedDate?.name?.includes('7')) {
          console.log('7')
          date0 = moment().subtract(7, 'days').format('YYYY-MM-DD')
          date1 = moment().format('YYYY-MM-DD')

        } else if (queryParams?.selectedDate?.name?.includes('14')) {
          date0 = moment().subtract(14, 'days').format('YYYY-MM-DD')
          date1 = moment().format('YYYY-MM-DD')

        } else if (queryParams?.selectedDate?.name?.includes('30')) {
          date0 = moment().subtract(30, 'days').format('YYYY-MM-DD')
          date1 = moment().format('YYYY-MM-DD')

        } else {
          date0 = moment().subtract(1, 'days').format('YYYY-MM-DD')
          date1 = moment().format('YYYY-MM-DD')

        }

        const queryParams = ({
          isDynamicDate: getDataFromQuery('isDynamicDate', false, true),
          isFlexible: getDataFromQuery('isFlexible', false, true),
          selectedZone: getDataFromQuery('selectedZone'),
          selectedCity: getDataFromQuery('selectedCity'),
          selectedVechile: getDataFromQuery('selectedVechile'),
          selectedMeasures: getDataFromQuery('selectedMeasures'),
          selectBinPositionOptions: getDataFromQuery('selectBinPositionOptions'),
          selectBinColorOptions: getDataFromQuery('selectBinColorOptions'),
          selectedCapacityOptions: getDataFromQuery('selectedCapacityOptions'),
          group_by: getDataFromQuery('groupByName', false) && getDataFromQuery('groupByValue', false) ? { name: getDataFromQuery('groupByName', false), value: getDataFromQuery('groupByValue', false) } : null,
          selectedRange: getDataFromQuery('selectedRangeName', false) ? {
            name: getDataFromQuery('selectedRangeName', false),
          } : null,
          selectedDate: getDataFromQuery('selectedDateName', false) && getDataFromQuery('dateFrom', false) && getDataFromQuery('dateTo', false) ? {
            name: getDataFromQuery('selectedDateName', false),
            dateFrom: getDataFromQuery('dateFrom', false),
            dateTo: getDataFromQuery('dateTo', false),
          } : null,
          filterControl: {
            binPosition: getDataFromQuery('binPosition', false, true),
            binSize: getDataFromQuery('binSize', false, true),
            binCapacity: getDataFromQuery('binCapacity', false, true),
            binColor: getDataFromQuery('binColor', false, true),
            totalVechile: getDataFromQuery('totalVechile', false, true),
            vechilePerformance: getDataFromQuery('vechilePerformance', false, true),
            totalLifts: getDataFromQuery('totalLifts', false, true),
            totalBins: getDataFromQuery('totalBins', false, true),
            average: getDataFromQuery('average', false, true),

          },
          defaultDateTo: getDataFromQuery('defaultDateTo', false),
          defaultDateFrom: getDataFromQuery('defaultDateFrom', false),
          selectLiftStatusOptions: getDataFromQuery('selectLiftStatusOptions')
        })
        if (queryParams?.isDynamicDate && !queryParams?.isFlexible && queryParams?.selectedDate
          && !queryParams?.selectedDate?.name?.includes('Exact')) {

          //set dynamic date for last day , last 7 day last 14 days...
          let date0 = queryParams?.selectedDate?.dateFrom
          let date1 = queryParams?.selectedDate?.dateTo
          if (queryParams?.selectedDate?.name?.includes('7')) {
            console.log('7')
            date0 = moment().subtract(7, 'days').format('YYYY-MM-DD')
            date1 = moment().format('YYYY-MM-DD')

          } else if (queryParams?.selectedDate?.name?.includes('14')) {
            date0 = moment().subtract(14, 'days').format('YYYY-MM-DD')
            date1 = moment().format('YYYY-MM-DD')

          } else if (queryParams?.selectedDate?.name?.includes('30')) {
            date0 = moment().subtract(30, 'days').format('YYYY-MM-DD')
            date1 = moment().format('YYYY-MM-DD')

          } else {
            date0 = moment().subtract(1, 'days').format('YYYY-MM-DD')
            date1 = moment().format('YYYY-MM-DD')

          }
          queryParams.selectedDate.dateFrom = date0
          queryParams.selectedDate.dateTo = date1
        }
        let filteredNullValues = Object.fromEntries(
          Object.entries(queryParams).filter(([_, v]) => v != null)
        );

        console.log('456')

        dispatch(setAllFilter(filteredNullValues))
        if (getDataFromQuery('id', false)) { dispatch(onSelectFavorite(getDataFromQuery('id', false),)) }


        if (router.pathname.includes('dashboard')) {
          if (vechiles.length) {
            dispatch(filterStart());
            // dispatch(fetchWasteBinMore())
          }
        } else if (router.pathname.includes('reports')) {
          if (vechiles.length) {
            dispatch(filterReport());
          }
        }


      }
    }

  }, [vechiles, router.pathname, mapVechiles]);




  return null
}
