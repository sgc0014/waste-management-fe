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
  FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_FAIL,
  FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_SUCCESS,
  FETCH_VSS_DATA_START,
  FETCH_VSS_DATA_SUCCESS,
  FETCH_ZONE_POLYGON,
  FILTER_CONTAINER_REPORT_SUCCESS,
  FILTER_FAIL,
  FILTER_INPUT4_REPORT_SUCCESS,
  FILTER_INPUT_REPORT_SUCCESS,
  FILTER_REPORT_FAIL,
  FILTER_REPORT_START,
  FILTER_REPORT_SUCCESS,
  FILTER_START,
  FILTER_WEIGHT_REPORT_SUCCESS,
  REMOVE_FILTER_DATA,
  RESET_FILTER,
  SELECT_FAVORITE,
  SELECT_FAVORITE_START,
  SET_ALL_FILTER,
  SET_FILTER,
  SET_FILTER_CONTROL,
  SET_FILTER_TAB_VALUE,
} from "../Action/types.js";
import { uniq } from "lodash";

const initialState = {
  destinations: [],

  zones: [],

  vechiles: [],
  inputVechiles: [],
  serials: [],
  serialsList: [],
  cityPolygon: null,
  zonePolygon: null,
  userFilterData: null,
  locationsData: [],
  locations: [],
  cityData: [],
  zonesData: [],
  vss_plates: [],
  selectedZoneId:[],
  selectedCityId:[],
  selectedSiteId:[],
  selectedRegionId:[],

  filterBy: [
    { name: "City", value: "city" },
    { name: "Vehicle", value: "plate" },
    { name: "Zone", value: "zone" },
    { name: "Region", value: "region" },
    { name: "Site", value: "site" },
  ],
  containerFilterBy: [
    { name: 'City', value: 'city' },
    { name: 'Zone', value: 'zone' },
    { name: 'Vehicle', value: 'plate' },
    { name: 'Driver', value: 'SENSOR_OR_WORK_PLAN_DRIVER_NAME' },
    { name: 'Region', value: 'region' },
    { name: 'Site', value: 'site' }
  ],
  input3FilterBy: [
    { name: 'City', value: 'city' },
    { name: 'Zone', value: 'zone' },
    { name: 'Vehicle', value: 'plate' },
    { name: 'Region', value: 'region' },
    { name: 'Site', value: 'site' }
  ],
  truckWeightFilterBy: [
    { name: "City", value: "city" },
    { name: "Zone", value: "zone" },
    { name: "Region", value: "region" },
    { name: "Site", value: "site" },
  ],
  group_by: { name: "City", value: "city" },

  liftData: [],
  binData: [],
  serialData: [],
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
    {
      name: "Lift Status",
      value: "Lift_Status",
    },
    {
      name: "Lift Type",
      value: "Lift_Type",
    },
    {
      name: "Serial",
      value: "lift_serial",
    },
  ],
  input3MeasureOptions: [
    {
      name: "Collection Status",
      value: "Lift_Status",
    },
    {
      name: "Lift Type",
      value: "Lift_Type",
    },
    {
      name: "Dumpster ID",
      value: "lift_serial",
    },
  ],
  containerMeasureOptions: [
    {
      name: "Fill level",
      value: "containerFullness",
    },

    {
      name: "Type",
      value: "containerType",
    },
    {
      name: "Connectivity",
      value: "containerType",
    },
  ],
  truckWeightMeasureOptions: [
    {
      name: "Vehicle Type",
      value: "vehicleType",
    },
    {
      name: "Measure By",
      value: "weightType",
    },
    {
      name: "Entrance Point",
      value: "Entrance Point",
    },
    {
      name: "Exit Point",
      value: "Exit Point",
    },
  ],
  craneMeasure: [
    {
      name: "Collection Status",
      value: "Lift_Status",
    },
    {
      name: "Color",
      value: "selectBinColorOptions",
    },
    {
      name: "Lift Type",
      value: "Lift_Type",
    },
    {
      name: "Dumpster ID",
      value: "lift_serial",
    },
    {
      name: "Container class",
      value: "container_class",
    },
  ],
  vehicleTypeWeightOptions: [
    {
      name: "Net",
      value: "Net",
    },
    {
      name: "Gross",
      value: "Gross",
    },
  ],
  locationTypeOptions: [],
  selectedVehicleType: [],
  selectedVehicleWeight: ["Net"],
  selectedLocationType: [],
  vehicleTypeOptions: [],
  positionData: [],
  colorData: [],
  capacityData: [],
  sizeData: [],
  zonePloygons: [],

  selectedMeasures: [
    // 'Home_Waste_Bin_Position',
    // 'Home_Waste_Bin_Capacity',
    // 'Home_Waste_Bin_Color',
    // 'Home_Waste_Bin_Size'
  ],
  selectedContainerMeasures: [],

  selectedCity: [],

  selectedZone: [],
  selectedSite: [],
  selectedRegion: [],
  selectedVechile: [],
  selectedLocation: [],
  selectedMapCity: [],
  selectedMapZone: [],
  selectedMapVechile: [],
  selectedMapLocation: [],
  // selectedSite: [],
  selectedType: [],
  containerSiteOptions: [],
  selectedRange: {
    name: "Last 7 Days",
  },
  selectedDate: {
    name: "Exact Dates",
    dateFrom: moment().subtract(7, "days").format("YYYY-MM-DD"),
    dateTo: moment().format("YYYY-MM-DD"),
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
  vehicleOptions: [],
  driverOptions: [],
  selectedVehicleClass: [],
  selectedDriverClass: [],
  entranceNetWeight: [],
  entranceGrossWeight: [],
  exitGrossWeight: [],
  exitNetWeight: [],
  netWeight: [],
  placesWeight: [],
  capacityOptions: [
    {
      value: "capacity_0",
      name: "0%",
    },
    {
      value: "capacity_50",
      name: "50%",
    },
    {
      value: "capacity_100",
      name: "100%",
    },
  ],
  binColorOptions: [
    {
      name: 'color_green',
      value: 'color_green' 
    },
    {
      name: 'color_blue',
      value: 'color_blue'
    },
    {
      name: 'color_orange',
      value: 'color_orange'
    },
    {
      value: "color_black", 
      name: "color_black",
    },
    {
      value: "color_gray", 
      name: "color_gray",
    },
    {
      value: "color_brown", 
      name: "color_brown",
    },
     {
      value: "color_unknown", 
      name: "color_unknown",
    },
  ],
  binSizeOptions: [
    {
      value: "size_240_360",
      name: "240/360",
    },
    {
      value: "size_770_1100",
      name: "770/1100",
    },
  ],

  binPositionOptions: [
    {
      value: "position_open",
      name: "Open",
    },
    {
      value: "position_close",
      name: "Close",
    },
  ],
  liftStatusOptions: [
    {
      value: "BEGIN",
      name: "Begin",
    },
    {
      value: "MIDDLE",
      name: "Middle",
    },
    {
      value: "END",
      name: "End",
    },
  ],

  liftTypeOptions: [
    {
      value: "Qualified Lift",
      name: "Qualified Lift",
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
    driverPerformance: true,
    totalSerial: true,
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
  selectedContainerFullnessOptions: [],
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
  containerFullnessOptions: [
    {
      name: "Empty",
      value: "EMPTY",
    },
    {
      name: "Partial",
      value: "PARTIAL",
    },
    {
      name: "Full",
      value: "FULL",
    },
  ],
  containerFullness: [],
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
  collectedResponse: [],
  notCollectedResponse: [],
  plannedResponse: [],
  unPlannedResponse: [],
  containerMapResponse: [],
  weightResponse: [],
  containerWeightResponse: [],
  vehiclePerformanceResponse: [],
  truckPerformanceResponse: [],
  driverPerformanceResponse: [],
  vehicleAverageFullness: [],
  vehicleAverageAfterCollected: [],
  vehicleAverageBeforeCollected: [],
  truckAverageContainerCollected: [],
  truckAverageFullness: [],
  truckAverageBeforeCollected: [],
  truckAverageAfterCollected: [],
  driverAverageContainerCollected: [],
  driverAverageFullness: [],
  driverAverageBeforeCollected: [],
  driverAverageAfterCollected: [],
  allSelectedRuleList: [],
  reportsData_summary_hideHeaders:[],
  reportsData_main_hideHeaders:[],
  reportsData_detailed_hideHeaders:[],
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
  
  inputReportsData_summary_hideHeaders:[],
  inputReportsData_main_hideHeaders:[],
  inputReportsData_detailed_hideHeaders:[],
  inputReportsData: {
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
  weightReport_main_hideHeaders:[],
  weightReport_detailed_hideHeaders:[],
  weightReport_summary_hideHeaders:[],
  weightReport: {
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
    summary: {
      count: 0,
      data: [],
      page: 1,
      limit: 10,
      

    },
  },
  containerReport_main_hideHeaders:[],
  containerReport_main_collection_hideHeaders:[],
  containerReport_detailed_hideHeaders:[],
  containerReport_summaryCity_hideHeaders:[],
  containerReport_summaryWorkplan_hideHeaders:[],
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
    mainCollection: {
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
  vehicleGroupOptions: [],
  vehiclegroupResponse: [],
  containergroupResponse: [],
  selectedContainerGroup: [],
  selectedVehicleGroup: [],
  favoriteList: [],
  defaultLoading: true,
  totalContainersCount: 0,
  pendingProcess: false,
  inputPendingProcess: false,
  containerPendingProcess: false,
  selectedEntrancePoint: [],
  selectedExitPoint: [],
  truckWeightEntranceMarker: [],
  truckWeightExitMarker: [],
  selectedVechileType:[],
  activeDataView:'Geographic Analysis',
  openFavModal:false,
  input2Vechiles:[],
  truckWeightVechiles:[],
  selectedVehicleId:[],
  input4Vechiles:[],
  input4Serials:[],
  containerConnectivity:[
    {name:'Online',value:'Online'},
    {name:'Offline',value:'Offline'},
  ],
  selectedContainerConnectivity:[],
  containerClass:[
    {name:'ON_THE_GROUND',value:'ON_THE_GROUND'},
    {name:'UNDER_GROUND',value:'UNDER_GROUND'},
  ],
  selectedContainerClass:[],
  selectedWorkplan:[],
  workplanMode:false,
  totalWorkplanRespose:[],
  collectedRespose:[],
  collectedPlaceResponse:[],
  totalCollectionReasonResponse:[],
    totalPlanned:[],
collected:[],
notCollected:[],
placeCollected:[],
placeNotCollected:[],
collectionReason:[],
averagePlannedCollection:[],
averageActualCollection:[],
averageNotCollected:[],
selectedWorkplanId:[],
selectedCollectionReason:[],
workplanPlanned:['planned'],
input4Report: {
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
onGround:[],
underGround:[],
colorResponse:null,
containerClassResponse:null
};

const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_FILTER_CONTROL:
      return {
        ...state,
        filterControl: { ...state.filterControl, ...action.payload },
      };
    case SET_FILTER:
      return {
        ...state,
        [action?.payload?.name]: action?.payload?.value,
        loading: false,
      };
    case SET_ALL_FILTER:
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
        defaultLoading: false,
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
    case FILTER_INPUT_REPORT_SUCCESS:
      return {
        ...state,
        inputReportsData: {
          ...state.inputReportsData,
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
    case FILTER_WEIGHT_REPORT_SUCCESS:
      return {
        ...state,
        weightReport: {
          ...state.weightReport,
          ...action.payload,
        },
        loading: false,
      };
      case FILTER_INPUT4_REPORT_SUCCESS:
      return {
        ...state,
        input4Report: {
          ...state.input4Report,
          ...action.payload,
        },
        loading: false,
      };

    case RESET_FILTER:
      return {
        ...state,
        selectedMeasures: initialState.selectedMeasures,
        selectedCity: initialState.selectedCity,
        selectedVechileType: initialState.selectedVechileType,
        selectedSite: initialState.selectedSite,
        selectedRegion: initialState.selectedRegion,
        selectSerial: initialState.selectSerial,
        selectedZone: initialState.selectedZone,
        selectedVechile: initialState.selectedVechile,
        selectedZoneId:[],
        selectedCityId:[],
        selectedSiteId:[],
        selectedRegionId:[],
        selectedVehicleId:[],
  input4Vechiles:[],
        selectedRange: {
          name: "Last 7 Days",
        },
        selectedDate: {
          name: "Exact Dates",
          dateFrom: moment().subtract(7, "days").format("YYYY-MM-DD"),
          dateTo: moment().format("YYYY-MM-DD"),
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
        selectedType: initialState.selectedType,
        selectedDriverClass: initialState.selectedDriverClass,
        selectedContainerFullnessOptions:
          initialState.selectedContainerFullnessOptions,
        selectPickup: initialState.selectPickup,
        selectedContainerConnectivity: initialState.selectedContainerConnectivity,
        containerConnectivity: initialState.containerConnectivity,
        selectedContainerClass: initialState.selectedContainerClass,
        selectedWorkplan:[],
        selectedWorkplanId:[],
        workplanPlanned:initialState.workplanPlanned,
        selectedCollectionReason:[]

        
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
    case FETCH_DEFAULT_DATA_START:
      return {
        ...state,
      };
    case FETCH_VSS_DATA_START:
    case FETCH_AVERAGE_FILTER_DATA_START:
    case FETCH_BIN_DATA_COUNT_START:
    case FILTER_START:
    case FILTER_REPORT_START:
      return {
        ...state,
        loading: true,
      };
    case FETCH_DEFAULT_DATA_FAIL:
      return {
        ...state,
        loading: false,
        reportsData: initialState.reportsData,
        defaultLoading: false,
      };

    case FETCH_VSS_DATA_SUCCESS:
    case FETCH_BIN_DATA_COUNT_FAIL:
    case FILTER_FAIL:
    case FILTER_REPORT_FAIL:
      return {
        ...state,
        loading: false,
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

    case FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_SUCCESS:
      return {
        ...state,
        truckWeightEntranceMarker: action.payload.entranceData,
        truckWeightExitMarker: action.payload.exitData,
      };
    case FETCH_TRUCK_WEIGHT_LIST_DASHBOARD_FAIL:
      return {
        ...state,
        truckWeightEntranceMarker: [],
        truckWeightExitMarker: [],
      };

    default:
      return state;
  }
};
export default filterReducer;
