import { FILTER_REPORT_DATA, FILTER_REPORT_DATA_FAIL, FILTER_REPORT_DATA_START, SET_FILTER_REPORT } from './types';

import axios from '../../axiosConfig1';

export const filterReportDataStart = () => {
  return {
    type: FILTER_REPORT_DATA_START,
    payload: {}
  };
};

export const setFilter = (data) => ({
  type: SET_FILTER_REPORT,
  payload: data
});

export const filterReportData = ({ page, offset, order, orderBy }) => async (dispatch, getState) => {
  const filterState = getState().filterReducer;
  const reportState = getState().reportReducer;

  const authState = getState().authReducer;
  console.log('page', page)
  dispatch(filterReportDataStart());
  try {
    const {
      zones,
      destinations,
      vechiles,
      selectedDate,
      selectedCity,
      selectedZone,
      selectedVechile,
      selectBinPositionOptions,
      selectBinColorOptions,
      selectBinSizeOptions,
      selectedCapacityOptions, selectBinPosition
    } = filterState;
    const { measureOptions, selectedMeasures } = reportState
    const filterParamsData = () => {
      const finalZone = !!selectedZone.length
        ? selectedZone.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`)
        : zones.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
      const finalCity = !!selectedCity.length
        ? selectedCity.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`)
        : destinations.reduce(
          (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
        );

      let finalVechile = [];
      let finalMeasure = []

      if (authState?.is_customer) {
        finalVechile = authState?.liscense_plate.reduce(
          (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
        );
      } else {
        finalVechile = !!selectedVechile.length
          ? selectedVechile.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
          : vechiles.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
      }
      finalMeasure = !!selectedMeasures.length
        ? selectedMeasures.reduce(
          (f, s) => `${f}','${s}`
        )
        : undefined
      const filterQueryParams = {
        bin_type: 'Waste_Bin_Lift',
        zone_list: "'" + finalZone + "'",
        city_list: "'" + finalCity + "'",
        plate_id_list: "'" + finalVechile + "'",
        occurence_from: selectedDate?.dateFrom ?? '2022-01-01',
        occurence_to: selectedDate?.dateTo ?? '2022-01-01',
        green_count: selectBinColorOptions?.includes('green_count')
          ? 1
          : undefined,
        orange_count: selectBinColorOptions?.includes('orange_count')
          ? 1
          : undefined,
        unknown_count: selectBinColorOptions?.includes('unknown_count')
          ? 1
          : undefined,
        position_open: selectBinPosition?.includes('position_open')
          ? 1
          : undefined,
        position_close: selectBinPosition?.includes('position_close')
          ? 1
          : undefined,
        size_240_360: selectBinSizeOptions?.includes('size_240_360')
          ? 1
          : undefined,
        size_770_1100: selectBinSizeOptions?.includes('size_770_1100')
          ? 1
          : undefined,
        capacity_0: selectedCapacityOptions?.includes('capacity_0')
          ? 1
          : undefined,
        capacity_50: selectedCapacityOptions?.includes('capacity_50')
          ? 1
          : undefined,
        capacity_100: selectedCapacityOptions?.includes('capacity_100')
          ? 1
          : undefined,
        measures: finalMeasure ? "'" + finalMeasure + "'" : undefined
      };

      return filterQueryParams;
    };
    const filterQueryParams = filterParamsData();

    const response = await axios.get(`api/event_raw_list`, {
      params: {
        ...filterQueryParams,
        page: page ?? 1,
        offset: offset ?? 10,
        order: order,
        sort: orderBy

      }
    });
    dispatch(filterReportDataSuccess({
      events: response.data.data,
      total: response.data.count
    }));

  } catch (error) {
    dispatch(filterReportDataFail());

  }
}


export const filterReportDataSuccess = (data) => {
  return {
    type: FILTER_REPORT_DATA,
    payload: data
  };
}

export const filterReportDataFail = () => {
  return {
    type: FILTER_REPORT_DATA_FAIL,
    payload: {}
  };
};
