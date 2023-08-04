import { uniq, random } from "lodash";
import moment from "moment";
import {
  FETCH_CONTAINER_LIST_FAIL,
  FETCH_CONTAINER_LIST_START,
  FETCH_CONTAINER_LIST_SUCCESS,
  FETCH_MAP_CITY_POLYGON,
  FETCH_MAP_DEFAULT_DATA_FAIL,
  FETCH_MAP_DEFAULT_DATA_START,
  FETCH_MAP_DEFAULT_DATA_SUCCESS,
  FETCH_MAP_MARKER,
  FETCH_MAP_MARKER_CLUSTER,
  FETCH_MAP_MARKER_FAIL,
  FETCH_MAP_MARKER_START,
  FETCH_MAP_ZONE_POLYGON,
  FETCH_TRUCK_WEIGHT_DETAIL_LIST_FAIL,
  FETCH_TRUCK_WEIGHT_DETAIL_LIST_START,
  FETCH_TRUCK_WEIGHT_DETAIL_LIST_SUCCESS,
  FETCH_TRUCK_WEIGHT_LIST_FAIL,
  FETCH_TRUCK_WEIGHT_LIST_START,
  FETCH_TRUCK_WEIGHT_LIST_SUCCESS,
  FETCH_VEHICLES_LIST_FAIL,
  FETCH_VEHICLES_LIST_START,
  FETCH_VEHICLES_LIST_SUCCESS,
  FETCH_VSS_DATA_FAIL,
  FETCH_VSS_DATA_START,
  FETCH_VSS_DATA_SUCCESS,
  FETCH_WORKPLAN_LIST_FAIL,
  FETCH_WORKPLAN_LIST_START,
  FETCH_WORKPLAN_LIST_SUCCESS,
  FILTER_MAP_FAIL,
  FILTER_MAP_START,
  GET_DATA_FROM_CLICKED_CONTAINER,
  GET_GRAPH_DETAILS_FAIL,
  GET_GRAPH_DETAILS_SUCCESS,
  RESET_MAP_FILTER,
  SET_MAP_ALL_FILTER,
  SET_MAP_FILTER,
  UPDATE_WORKPLAN_LIST_SUCCESS,
} from "../Action/types.js";
import { randomId } from "@/Helper.js";

const initialState = {
  destinations: [],
  truckDetails: [],
  zones: [],
  vechiles: [],
  cityPolygon: null,
  zonePolygon: null,
  locationsData: [],
  locations: [],
  cityData: [],
  zonesData: [],
  vss_plates: [],
  liftData: [],
  binData: [],
  selectedCity: [],
  selectedZone: [],
  selectedVechile: [],
  selectedLocation: [],
  selectedMapCity: [],
  selectedMapZone: [],
  selectedMapVechile: [],
  selectedMapLocation: [],
  stateMarkers: [],
  stateCluster: [],
  plate_event: [],
  loading: false,
  mapLoading: false,
  vssLoading: false,
  group_by: { name: "Vehicle", value: "plate" },
  selectedRange: {
    name: "Last Year",
  },
  selectedDate: {
    name: "2023",
    dateFrom: moment().subtract(1, "days").format("YYYY-MM-DD"),
    dateTo: moment().format("YYYY-MM-DD"),
  },
  selectedContainerGroup: [],
  selectedContainerMonitoring: [],
  selectedContainerSite: [],
  containerGroupOptions: [],

  containerMonitoringOptions: [],
  containerSiteOptions: [],
  containers: [],
  containerSensorData: [],
  containersData: [],
  workplanLoading: false,
  workplan: {
    workplanlist: [],
    total: 0,
  },
  workplanPageData: false,
  containerLoading: false,
  container: {
    containerlist: [],
    total: 0,
  },
  containerPageData: false,
  vehicleLoading: false,
  vehicle: {
    vehicleList: [],
    total: 0,
  },
  resetMap: false,
  searchMode: "country",
  searchValue: "Isreal",
  searchId: null,
  workplanSearchType: "All",
  workplanSearchValue: "",
  selectedWorkplan: null,
  searchType: "All",
  truckWeight: {
    truckWeightList: [],
    total: 0,
  },
  truckWeightPageData: false,
  truckWeightLoading: false,
  searchPolygon: null,
  selectedTruckWeight: null,
  selectedTruckWeightDetail: null,
};

const mapReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_MAP_FILTER:
      return {
        ...state,
        [action?.payload?.name]: action?.payload?.value,
        loading: false,
      };
    case SET_MAP_ALL_FILTER:
      return {
        ...state,
        ...action.payload,
      };

    case FETCH_MAP_DEFAULT_DATA_SUCCESS:
      return {
        ...state,
        ...action.payload,
        loading: false,
      };

    case RESET_MAP_FILTER:
      return {
        ...state,
        selectedMeasures: initialState.selectedMeasures,
        selectedCity: initialState.selectedCity,
        selectedZone: initialState.selectedZone,
        selectedVechile: initialState.selectedVechile,
        selectedRange: {
          name: "Last Year",
        },
        selectedDate: {
          name: "2023",
          dateFrom: moment("2023-01-01").startOf("year").format("YYYY-MM-DD"),
          dateTo: moment("2023-01-01").endOf("year").format("YYYY-MM-DD"),
        },
        defaultDateFrom: initialState.defaultDateFrom,
        defaultDateTo: initialState.defaultDateTo,
        isFlexible: true,
        selectedTruckWeightDetail: [],
      };

    case FETCH_MAP_MARKER_START:
      return {
        ...state,
        mapLoading: true,
      };
    case FETCH_MAP_MARKER:
      return {
        ...state,
        stateMarkers: uniq([...action.payload]),
        loading: false,
        mapLoading: false,
      };
    case FETCH_MAP_MARKER_FAIL:
      return {
        ...state,
        loading: false,
        mapLoading: false,
        error: action.payload,
      };
    case FETCH_MAP_MARKER_CLUSTER:
      return {
        ...state,
        stateCluster: uniq([...action.payload]),
        loading: false,
      };

    case FETCH_VSS_DATA_START:
      return {
        ...state,
        vssLoading: true,
      };
    case FETCH_MAP_DEFAULT_DATA_START:
    case FILTER_MAP_START:
      return {
        ...state,
        loading: true,
      };
    case FETCH_VSS_DATA_SUCCESS:
      return {
        ...state,
        vssLoading: false,
      };
    case FETCH_VSS_DATA_FAIL:
      return {
        ...state,
        vssLoading: false,
      };
    case FETCH_MAP_DEFAULT_DATA_FAIL:
      return {
        ...state,
        loading: false,
      };

    case FILTER_MAP_FAIL:
      return {
        ...state,
        loading: false,
        plate_event: [],
      };

    case FETCH_MAP_ZONE_POLYGON:
      return {
        ...state,
        loading: false,
        zonePolygon: action.payload,
      };
    case FETCH_MAP_CITY_POLYGON:
      return {
        ...state,
        loading: false,
        cityPolygon: action.payload,
      };

    case FETCH_WORKPLAN_LIST_START:
      return {
        ...state,
        workplanLoading: true,
      };
    case FETCH_WORKPLAN_LIST_SUCCESS:
      return {
        ...state,
        workplanLoading: false,
        workplan: {
          workplanlist: action.payload.results,
          total: action.payload.total,
        },
      };
    case UPDATE_WORKPLAN_LIST_SUCCESS:
      let updatedWorkplan = state.workplan.workplanlist;
      updatedWorkplan =
        updatedWorkplan &&
        updatedWorkplan.map((elem) => {
          console.log(
            "update",
            elem,
            action.payload,
            elem?.id === action?.payload?.id
          );

          if (elem?.id === action?.payload?.id) {
            return {
              ...action.payload,
              last_schedule_date: action?.payload.last_schedule_date,
              next_schedule_date: action?.payload.next_schedule_date,
              driver: action.payload?.driver,
              drivers: action.payload?.drivers,
              vehicles: action.payload?.vehicles,
              is_active: action.payload?.is_active,
            };
          }
          return elem;
        });
      console.log("updatedWorkplan", updatedWorkplan);
      return {
        ...state,
        workplanLoading: false,
        workplan: {
          workplanlist: updatedWorkplan,
          total: action.payload.count,
        },
        selectedWorkplan:
          state.selectedWorkplan?.id === action?.payload?.id
            ? action?.payload
            : state.selectedWorkplan,
      };
    case FETCH_WORKPLAN_LIST_FAIL:
      return {
        ...state,
        workplanLoading: true,
      };
    case FETCH_CONTAINER_LIST_START:
      return {
        ...state,
        containerLoading: true,
      };
    case FETCH_CONTAINER_LIST_SUCCESS:
      return {
        ...state,
        containerLoading: false,
        container: {
          containerlist: action.payload.data?.map((elem) => {
            const selected = action.payload?.containerSensorData.find(
              (el) => el?.CONTAINER_ID === elem?.container_id
            );
            return { ...elem, ...selected };
          }),
          total: action.payload.count,
        },
      };
    case FETCH_CONTAINER_LIST_FAIL:
      return {
        ...state,
        containerLoading: true,
      };
    case FETCH_VEHICLES_LIST_START:
      return {
        ...state,
        vehicleLoading: true,
      };
    case FETCH_VEHICLES_LIST_SUCCESS:
      return {
        ...state,
        vehicleLoading: false,
        vehicle: {
          vehicleList: action.payload.results,
          total: action.payload.total,
        },
      };
    case FETCH_VEHICLES_LIST_FAIL:
      return {
        ...state,
        vehicleLoading: true,
      };

    case GET_GRAPH_DETAILS_SUCCESS:
      return {
        ...state,
        graphData: action.payload,
      };
    case GET_GRAPH_DETAILS_FAIL:
      return {
        ...state,
        error: action.payload,
      };
    case GET_DATA_FROM_CLICKED_CONTAINER:
      return {
        ...state,
        clickedContainer: action.payload.row,
        toggle: action.payload.toggle,
      };

    case FETCH_TRUCK_WEIGHT_LIST_START:
      return {
        ...state,
        truckWeightLoading: true,
      };
    case FETCH_TRUCK_WEIGHT_LIST_SUCCESS:
      return {
        ...state,
        truckWeightLoading: false,

        truckWeight: {
          truckWeightList: action.payload.data
            ? action.payload.data &&
              action.payload.data.map((el) => ({ ...el, id: randomId() }))
            : [],
          total: action.payload.total,
        },
      };

    case FETCH_TRUCK_WEIGHT_LIST_FAIL:
      return {
        ...state,
        truckWeightLoading: false,
      };
    case FETCH_TRUCK_WEIGHT_DETAIL_LIST_START:
      return {
        ...state,
        truckWeightLoading: true,
      };
    case FETCH_TRUCK_WEIGHT_DETAIL_LIST_SUCCESS:
      return {
        ...state,
        truckWeightLoading: false,
        selectedTruckWeightDetail: action.payload.data
          ? action.payload.data &&
            action.payload.data.map((el) => ({ ...el, id: randomId() }))
          : [],
      };

    case FETCH_TRUCK_WEIGHT_DETAIL_LIST_FAIL:
      return {
        ...state,
        truckWeightLoading: false,
      };

    default:
      return state;
  }
};
export default mapReducer;
