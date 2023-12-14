import moment from "moment";
import {
  FAVORITE_DASHBOARD_DELETE_FAIL,
  FAVORITE_DASHBOARD_DELETE_START,
  FAVORITE_DASHBOARD_DELETE_SUCCESS,
  FAVORITE_DASHBOARD_FAIL,
  FAVORITE_DASHBOARD_START,
  FAVORITE_DASHBOARD_SUCCESS,
  FETCH_AVERAGE_FILTER_DATA,
  FETCH_AVERAGE_FILTER_DATA_START,
  FETCH_BIN_DATA_COUNT,
  FETCH_BIN_DATA_COUNT_FAIL,
  FETCH_BIN_DATA_COUNT_START,
  FETCH_CITY_POLYGON,
  FETCH_DEFAULT_DATA_FAIL,
  FETCH_DEFAULT_DATA_START,
  FETCH_DEFAULT_DATA_SUCCESS,
  FETCH_FAVORITE_DASHBOARD_FAIL,
  FETCH_FAVORITE_DASHBOARD_START,
  FETCH_FAVORITE_DASHBOARD_SUCCESS,
  FETCH_MARKER,
  FETCH_MARKER_CLUSTER,
  FETCH_MARKER_FAIL,
  FETCH_MARKER_START,
  FETCH_MORE_WASTE_BIN,
  FETCH_VSS_DATA_START,
  FETCH_VSS_DATA_SUCCESS,
  FETCH_ZONE_POLYGON,
  FILTER_CONTAINER_REPORT_SUCCESS,
  FILTER_FAIL,
  FILTER_REPORT_FAIL,
  FILTER_REPORT_START,
  FILTER_REPORT_SUCCESS,
  FILTER_START,
  REMOVE_FILTER_DATA,
  RESET_FILTER,
  SELECT_FAVORITE,
  SELECT_FAVORITE_START,
  SET_ALL_FILTER,
  SET_ALL_INTERACTIVE_FILTER,
  SET_FILTER,
  SET_FILTER_CONTROL,
  SET_FILTER_TAB_VALUE,
  SET_INTERACTIVE_FILTER,
  SET_INTERACTIVE_FILTER_CONTROL,
} from "../Action/types.js";
import { uniq } from "lodash";

const initialState = {
  destinations: [],

  zones: [],

  vechiles: [],
  serials: [],
  cityPolygon: null,
  zonePolygon: null,
  userFilterData: null,
  locationsData: [],
  locations: [],
  cityData: [],
  zonesData: [],
  vss_plates: [],

  filterBy: [
    { name: "City", value: "city" },
    { name: "Vehicle", value: "plate" },
    { name: "Zone", value: "zone" },
  ],
  containerFilterBy: [
    { name: "City", value: "city" },
    { name: "Vehicle", value: "plate" },
    { name: "Collected", value: "collected" },
    { name: "Not Collected", value: "not_collected" },
  ],
  input3FilterBy: [
    { name: "City", value: "city" },
    { name: "Vehicle", value: "plate" },
  ],
  group_by: { name: "Vehicle", value: "plate" },
  liftData: [],
  binData: [],
  serialData: [],
  classesOptions: [
    {
      name: "Fullness",
      value: "Fullness",
    },
    {
      name: "Status",
      value: "Status",
    },
    {
      name: "Type",
      value: "Type",
    },
    {
      name: "Size",
      value: "Size",
    },
  ],
  measureOptions: [
    {
      name: "Position",
      value: "Home_Waste_Bin_Position",
    },
    {
      name: "Capacity",
      value: "Home_Waste_Bin_Capacity",
    },
    {
      name: "Color",
      value: "Home_Waste_Bin_Color",
    },
    {
      name: "Size",
      value: "Home_Waste_Bin_Size",
    },
  ],
  containerMeasureOptions: [
    {
      name: "Capacity",
      value: "containerCapacity",
    },
    {
      name: "Weight",
      value: "containerWeight",
    },
    {
      name: "Type",
      value: "containerType",
    },
    {
      name: "Status",
      value: "containerStatus",
    },
  ],

  positionData: [],
  colorData: [],
  capacityData: [],
  sizeData: [],

  selectedMeasures: ["Fullness", "Status", "Type", "Size"],
  selectedContainerMeasures: [
    "containerCapacity",
    "containerWeight",
    "containerType",
    "containerStatus",
  ],

  selectedCity: [],
  selectedZone: [],
  selectedVechile: [],
  selectedLocation: [],
  selectedMapCity: [],
  selectedMapZone: [],
  selectedMapVechile: [],
  selectedMapLocation: [],
  selectedRange: {
    name: "Last Year",
  },
  selectedDate: {
    name: "Exact Dates",
    dateFrom: moment("2023-01-01").startOf("year").format("YYYY-MM-DD"),
    dateTo: moment("2023-01-01").endOf("year").format("YYYY-MM-DD"),
  },
  defaultDateFrom: moment()
    .subtract(1, "year")
    .startOf("year")
    .format("YYYY-MM-DD"),
  defaultDateTo: moment()
    .subtract(1, "year")
    .endOf("year")
    .format("YYYY-MM-DD"),
  isFlexible: false,
  isDynamicDate: true,
  selectedFullnessOptions: [],
  selectedStatusOptions: [],
  selectedTypeOptions: [],
  selectedSizeOptions: [],
  selectedCapacityOptions: [],
  selectBinPositionOptions: [],
  selectBinColorOptions: [],
  selectBinSizeOptions: [],
  selectLiftStatusOptions: [],
  selectSerial: [],
  selectLiftTypeOptions: ["Qualified Lift"],
  selectContainerCapacityOptions: [],
  selectContainerWeightOptions: [],
  selectContainerTypeOptions: [],
  selectContainerStatusOptions: [],
  capacityOptions: [
    {
      name: "capacity_0",
      value: "0%",
    },
    {
      name: "capacity_50",
      value: "50%",
    },
    {
      name: "capacity_100",
      value: "100%",
    },
  ],
  binColorOptions: [
    {
      name: "color_green",
      value: "GREEN",
    },
    {
      name: "color_blue",
      value: "BLUE",
    },
    {
      name: "color_orange",
      value: "ORANGE",
    },
    {
      name: "color_unknown",
      value: "UNKNOWN",
    },
  ],
  binSizeOptions: [
    {
      name: "size_240_360",
      value: "240/360",
    },
    {
      name: "size_770_1100",
      value: "770/1100",
    },
  ],

  binPositionOptions: [
    {
      name: "position_open",
      value: "OPEN",
    },
    {
      name: "position_close",
      value: "CLOSE",
    },
  ],
  liftStatusOptions: [
    {
      name: "BEGIN",
      value: "BEGIN",
    },
    {
      name: "MIDDLE",
      value: "MIDDLE",
    },
    {
      name: "END",
      value: "END",
    },
  ],

  liftTypeOptions: [
    {
      name: "Qualified Lift",
      value: "Qualified Lift",
    },
    {
      name: "Unqualified Lift",
      value: "Unqualified Lift",
    },
    {
      name: "Lift Without Bin",
      value: "Lift Without Bin",
    },
  ],

  fullnessOptions: [
    {
      name: "Empty",
      value: "Empty",
    },
    {
      name: "Full",
      value: "Full",
    },
    {
      name: "0%-25%",
      value: "0%-25%",
    },
    {
      name: "25%-50%",
      value: "25%-50%",
    },
    {
      name: "50%-75%",
      value: "50%-75%",
    },
    {
      name: "75%-100%",
      value: "75%-100%",
    },
  ],

  statusOptions: [
    {
      name: "Online",
      value: "Online",
    },
    {
      name: "Offline",
      value: "Offline",
    },
  ],

  typeOptions: [
    {
      name: "Type A",
      value: "Type A",
    },
    {
      name: "Type B",
      value: "Type B",
    },
    {
      name: "Type C",
      value: "Type C",
    },
    {
      name: "Type D",
      value: "Type D",
    },
    {
      name: "Type E",
      value: "Type E",
    },
    {
      name: "Type F",
      value: "Type F",
    },
  ],

  sizeOptions: [
    {
      name: "Size 1",
      value: "Size 1",
    },
    {
      name: "Size 2",
      value: "Size 2",
    },
    {
      name: "Size 3",
      value: "Size 3",
    },
    {
      name: "Size 4",
      value: "Size 4",
    },
    {
      name: "Size 5",
      value: "Size 5",
    },
    {
      name: "Size 6",
      value: "Size 6",
    },
  ],

  averageData: {
    averageBin: [],
    averageLift: [],
  },
  vechilePerformance: {
    vechileBin: [],
    vechileLift: [],
    vechileWorkingDays: [],
    vechileWorkingHours: [],
  },

  reportsData: {
    detailed: {
      count: 0,
      data: [],
      page: 1,
      limit: 10,
    },
    summary: {
      count: 0,
      data: [],
      page: 1,
      limit: 10,
    },
    main: {
      count: 0,
      data: [],
      page: 1,
      limit: 10,
    },
  },
  stateMarkers: [],
  stateCluster: [],
  loading: false,
  filterControl: {
    totalLifts: true,
    totalBins: true,
    binPosition: true,
    binSize: true,
    binColor: true,
    binCapacity: true,
    average: true,
    totalVechile: true,
    vechilePerformance: true,
    totalSerial: true,
    fullness: true,
    status: true,
    type: true,
    size: true,
  },
  favorite: null,
  filterTabValue: 0,
  favoriteLoading: false,
  mapLoading: false,
  binAverageFilter: null,
  liftAverageFilter: null,
  positionAverageFilter: null,
  sizeAverageFilter: null,
  colorAverageFilter: null,
  capacityAverageFilter: null,
  binCurrPerDay: null,
  liftCurrPerDay: null,
  positionCurrPerDay: null,
  sizeCurrPerDay: null,
  colorCurrPerDay: null,
  capacityCurrPerDay: null,
  dashboardType: "truck",
  containerCapacity: true,
  containerWeight: true,
  containerStatus: true,
  containerType: true,
  selectedContainerCapacityOptions: [],
  selectBinWeightOptions: [],
  selectPickup: [],
  pickupReasonChart: true,
  pickupOptions: [
    {
      name: "full",
      value: "PICKUP_FULL",
    },
    {
      name: "fall",
      value: "PICKUP_FALL",
    },
    {
      name: "offline",
      value: "PICKUP_OFFLINE",
    },
    {
      name: "fixed",
      value: "PICKUP_FIXED",
    },
  ],
  containerCapacityOptions: [
    {
      name: "capacity_empty",
      value: "capacity_empty",
    },
    {
      name: "capacity_50",
      value: "capacity_50",
    },
    {
      name: "capacity_80",
      value: "capacity_80",
    },
    {
      name: "capacity_full",
      value: "capacity_full",
    },
  ],
  containerWeightOptions: [
    {
      name: "1000",
      value: "1000",
    },
    {
      name: "2000",
      value: "2000",
    },
    {
      name: "3000",
      value: "3000",
    },
  ],
  containerTypeOptions: [],
  containerStatusOptions: [
    {
      name: "container_online",
      value: "container_online",
    },
    {
      name: "container_offline",
      value: "container_offline",
    },
  ],
  containerCollectedOptions: [
    {
      name: "collected",
      value: "collected",
    },
    {
      name: "not_collected",
      value: "not_collected",
    },
  ],
  containers: [],
  containersData: [],
  selectedContainers: [],
  totalResponse: [],
  statusResponse: [],
  capacityResponse: [],
  pickupReason: [],
  containerMapResponse: [],
  containerWeightResponse: [],
  containerReport: {
    detailed: {
      count: 0,
      data: [],
      page: 1,
      limit: 10,
    },
    main: {
      count: 0,
      data: [],
      page: 1,
      limit: 10,
    },
    summaryCity: {
      count: 0,
      data: [],
      page: 1,
      limit: 10,
    },
    summaryWorkplan: {
      count: 0,
      data: [],
      page: 1,
      limit: 10,
    },
  },
  show_only_pickup_reason: [],
  show_only_collected_not_collected: [],
  show_only_capacity: [],
  show_only_status: [],
  dateMode: false,
  containerGroupOptions: [],
  containerMonitoringOptions: [],
  containerSiteOptions: [],
  vehicleGroupOptions: [],
  vehiclegroupResponse: [],
  containergroupResponse: [],
  selectedContainerGroup: [],
  selectedVehicleGroup: [],
  favoriteList: [],
};

const interactiveMapReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_INTERACTIVE_FILTER_CONTROL:
      return {
        ...state,
        filterControl: { ...state.filterControl, ...action.payload },
      };
    case SET_INTERACTIVE_FILTER:
      return {
        ...state,
        [action?.payload?.name]: action?.payload?.value,
        loading: false,
      };
    case SET_ALL_INTERACTIVE_FILTER:
      return {
        ...state,
        ...action.payload,
      };

    case FETCH_AVERAGE_FILTER_DATA:
      return {
        ...state,
        ...action.payload,
        loading: false,
      };

    case FETCH_BIN_DATA_COUNT:
      return {
        ...state,
        ...action.payload,
        loading: false,
      };
    case FETCH_DEFAULT_DATA_SUCCESS:
      return {
        ...state,
        ...action.payload,
        loading: false,
      };
    case FILTER_REPORT_SUCCESS:
      return {
        ...state,
        reportsData: {
          ...state.reportsData,
          ...action.payload,
        },
        loading: false,
      };
    case FILTER_CONTAINER_REPORT_SUCCESS:
      return {
        ...state,
        containerReport: {
          ...state.containerReport,
          ...action.payload,
        },
        loading: false,
      };

    case RESET_FILTER:
      return {
        ...state,
        selectedMeasures: initialState.selectedMeasures,
        selectedCity: initialState.selectedCity,
        selectSerial: initialState.selectSerial,
        selectedZone: initialState.selectedZone,
        selectedVechile: initialState.selectedVechile,
        selectedRange: {
          name: "Last Year",
        },
        selectedDate: {
          name: "Exact Dates",
          dateFrom: moment("2023-01-01").startOf("year").format("YYYY-MM-DD"),
          dateTo: moment("2023-01-01").endOf("year").format("YYYY-MM-DD"),
        },
        selectedCapacityOptions: initialState.selectedCapacityOptions,
        selectBinPositionOptions: initialState.selectBinPositionOptions,
        selectBinColorOptions: initialState.selectBinColorOptions,
        selectBinSizeOptions: initialState.selectBinSizeOptions,
        filterControl: initialState.filterControl,
        favorite: null,
        filterTabValue: 0,
        selectLiftStatusOptions: initialState.selectLiftStatusOptions,
        defaultDateFrom: initialState.defaultDateFrom,
        defaultDateTo: initialState.defaultDateTo,
        isFlexible: false,
        selectLiftTypeOptions: initialState.selectLiftTypeOptions,
        selectedContainers: initialState.selectedContainers,
        selectContainerStatusOptions: initialState.selectContainerStatusOptions,
        selectContainerTypeOptions: initialState.selectContainerTypeOptions,
        selectedContainerCapacityOptions:
          initialState.selectedContainerCapacityOptions,
        selectBinWeightOptions: initialState.selectBinWeightOptions,
        selectContainerWeightOptions: initialState.selectContainerWeightOptions,
      };
    case REMOVE_FILTER_DATA:
      return {
        ...initialState,
      };

    case FETCH_MARKER_START:
      return {
        ...state,
        mapLoading: true,
      };
    case FETCH_MARKER:
      return {
        ...state,
        stateMarkers: uniq([...action.payload]),
        loading: false,
        mapLoading: false,
      };
    case FETCH_MARKER_FAIL:
      return {
        ...state,
        loading: false,
        mapLoading: false,
        error: action.payload,
      };
    case FETCH_MARKER_CLUSTER:
      return {
        ...state,
        stateCluster: uniq([...action.payload]),
        loading: false,
      };

    case FETCH_MORE_WASTE_BIN:
      return {
        ...state,
        stateMarkers: [...state.stateMarkers, ...action.payload],
        loading: false,
      };
    case FETCH_VSS_DATA_START:
    case FETCH_AVERAGE_FILTER_DATA_START:
    case FETCH_DEFAULT_DATA_START:
    case FETCH_BIN_DATA_COUNT_START:
    case FILTER_START:
    case FILTER_REPORT_START:
      return {
        ...state,
        loading: true,
      };
    case FETCH_VSS_DATA_SUCCESS:
    case FETCH_DEFAULT_DATA_FAIL:
    case FETCH_BIN_DATA_COUNT_FAIL:
    case FILTER_FAIL:
    case FILTER_REPORT_FAIL:
      return {
        ...state,
        loading: false,
        reportsData: initialState.reportsData,
      };

    case FETCH_ZONE_POLYGON:
      return {
        ...state,
        loading: false,
        zonePolygon: action.payload,
      };
    case FETCH_CITY_POLYGON:
      return {
        ...state,
        loading: false,
        cityPolygon: action.payload,
      };
    case FAVORITE_DASHBOARD_DELETE_START:
    case FETCH_FAVORITE_DASHBOARD_START:
    case FAVORITE_DASHBOARD_START:
      return {
        ...state,
        favoriteLoading: true,
      };

    case FAVORITE_DASHBOARD_SUCCESS:
      let finalFavoriteList = state.favoriteList;
      if (action.payload?.edit) {
        finalFavoriteList = finalFavoriteList.map((elem) => {
          if (elem?.id === action?.payload?.data?.id) {
            return action?.payload?.data;
          }
          return elem;
        });
      } else {
        finalFavoriteList = [...state.favoriteList, action.payload];
      }
      return {
        ...state,
        favoriteLoading: false,
        favoriteList: finalFavoriteList,
        favorite: !action.payload?.edit
          ? action.payload[0]
          : action.payload.data,
        filterTabValue: !action.payload?.edit
          ? finalFavoriteList.length
          : state.filterTabValue,
      };
    case FAVORITE_DASHBOARD_DELETE_FAIL:
    case FETCH_FAVORITE_DASHBOARD_FAIL:
    case FAVORITE_DASHBOARD_FAIL:
      return {
        ...state,
        favoriteLoading: false,
        error: action.payload,
      };

    case FETCH_FAVORITE_DASHBOARD_SUCCESS:
      return {
        ...state,
        favoriteList: action.payload,
        favoriteLoading: false,
      };

    case FAVORITE_DASHBOARD_DELETE_SUCCESS:
      return {
        ...state,
        favoriteLoading: false,
        favoriteList: state.favoriteList.filter(
          (elem) => elem?.id !== action.payload
        ),
        favorite:
          action.payload === state.favorite?.id ? null : state?.favorite,
        filterTabValue: 0,
      };
    case SELECT_FAVORITE_START:
      return {
        ...state,
        favoriteLoading: true,
      };
    case SELECT_FAVORITE:
      return {
        ...state,
        favorite: state.favoriteList.find(
          (elem) => elem?.id === action.payload
        ),
        favoriteLoading: false,
      };
    case SET_FILTER_TAB_VALUE:
      return {
        ...state,
        filterTabValue: action.payload,
      };

    default:
      return state;
  }
};
export default interactiveMapReducer;
