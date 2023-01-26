import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useSearchParams } from 'react-router-dom';


import { fetchFavoriteDashboard, fetchWasteBinMore, filterReport, filterStart, onSelectFavorite, setAllFilter } from '../Redux/Action/filterAction';

export default function useSetFilterFromQuery() {
  const dispatch = useDispatch();
  const router = useLocation()
  const {
    vechiles
  } = useSelector((state) => state.filterReducer);

  let [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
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

          return data
        }
        return null
      }

      const queryParams = ({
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

        }
      })

      let filteredNullValues = Object.fromEntries(
        Object.entries(queryParams).filter(([_, v]) => v != null)
      );
      dispatch(setAllFilter(filteredNullValues))
      dispatch(onSelectFavorite(getDataFromQuery('id', false),))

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
  }, [vechiles, router.pathname]);




  return null
}
