import moment from "moment";

import regular from "@/assets/images/regular.png";
import crane from "@/assets/images/crane.png";
import largeContainer from "@/assets/images/largeContainer.png";
import weight from "@/assets/images/weight.png";
import container from "@/assets/images/container.png";
import {
  ADD_NOTE_WORKPLAN_FAIL,
  ADD_NOTE_WORKPLAN_START,
  ADD_NOTE_WORKPLAN_SUCCESS,
  ASSIGN_WORKPLAN_FAIL,
  ASSIGN_WORKPLAN_START,
  ASSIGN_WORKPLAN_SUCCESS,
  COMPARE_WORKPLAN_FAIL,
  COMPARE_WORKPLAN_START,
  COMPARE_WORKPLAN_SUCCESS,
  DELETE_WORKPLAN_POLICY_FAIL,
  DELETE_WORKPLAN_POLICY_START,
  DELETE_WORKPLAN_POLICY_SUCCESS,
  DELETE_WORKPLAN_ROUTES_FAIL,
  DELETE_WORKPLAN_ROUTES_START,
  DELETE_WORKPLAN_ROUTES_SUCCESS,
  DELETE_WORKPLAN_RULE_FAIL,
  DELETE_WORKPLAN_RULE_START,
  DELETE_WORKPLAN_RULE_SUCCESS,
  DELETE_WORKPLAN_THRESHOLD_FAIL,
  DELETE_WORKPLAN_THRESHOLD_START,
  DELETE_WORKPLAN_THRESHOLD_SUCCESS,
  EXECUTE_WORKPLAN_FAIL,
  EXECUTE_WORKPLAN_START,
  EXECUTE_WORKPLAN_SUCCESS,
  FAVORITE_DASHBOARD_DELETE_START,
  FAVORITE_DASHBOARD_START,
  FAVORITE_DASHBOARD_SUCCESS,
  FETCH_DEFAULT_DATA_FAIL,
  FETCH_DRIVER_CONTAINER,
  FETCH_DRIVER_CONTAINER_FAIL,
  FETCH_DRIVER_CONTAINER_SUCCESS,
  FETCH_DRIVER_LIST_FAIL,
  FETCH_DRIVER_LIST_START,
  FETCH_DRIVER_LIST_SUCCESS,
  FETCH_FAVORITE_DASHBOARD_START,
  FETCH_SELECTED_POLICY_FAIL,
  FETCH_SELECTED_POLICY_START,
  FETCH_SELECTED_POLICY_SUCCESS,
  FETCH_WORKPLAN_ACTUAL_ROUTE_FAIL,
  FETCH_WORKPLAN_ACTUAL_ROUTE_START,
  FETCH_WORKPLAN_ACTUAL_ROUTE_SUCCESS,
  FETCH_WORKPLAN_DEFAULT_DATA_START,
  FETCH_WORKPLAN_DEFAULT_DATA_SUCCESS,
  FETCH_WORKPLAN_FAIL,
  FETCH_WORKPLAN_PERFORMANCE_FAIL,
  FETCH_WORKPLAN_PERFORMANCE_START,
  FETCH_WORKPLAN_PERFORMANCE_SUCCESS,
  FETCH_WORKPLAN_POLICY_FAIL,
  FETCH_WORKPLAN_POLICY_START,
  FETCH_WORKPLAN_POLICY_SUCCESS,
  FETCH_WORKPLAN_ROUTES_FAIL,
  FETCH_WORKPLAN_ROUTES_START,
  FETCH_WORKPLAN_ROUTES_SUCCESS,
  FETCH_WORKPLAN_RULE_FAIL,
  FETCH_WORKPLAN_RULE_START,
  FETCH_WORKPLAN_RULE_SUCCESS,
  FETCH_WORKPLAN_START,
  FETCH_WORKPLAN_SUCCESS,
  FETCH_WORKPLAN_THRESHOLD_FAIL,
  FETCH_WORKPLAN_THRESHOLD_START,
  FETCH_WORKPLAN_THRESHOLD_SUCCESS,
  FETCH_WORKPLAN_VEHICLE_DATA_SUCCESS,
  GET_DETAILED_WORKPLAN_FAIL,
  GET_DETAILED_WORKPLAN_START,
  GET_DETAILED_WORKPLAN_SUCCESS,
  GET_SUMMARY_DOWNLOAD_DATA,
  GET_SUMMARY_WORKPLAN_FAIL,
  GET_SUMMARY_WORKPLAN_START,
  GET_SUMMARY_WORKPLAN_SUCCESS,
  REMOVE_WORKPLAN_FILTER_DATA,
  RESET_WORKPLAN,
  RESET_WORKPLAN_FILTER,
  RESET_WORKPLAN_POLICY,
  SAVE_WORKPLAN_FAIL,
  SAVE_WORKPLAN_POLICY_FAIL,
  SAVE_WORKPLAN_POLICY_START,
  SAVE_WORKPLAN_POLICY_SUCCESS,
  SAVE_WORKPLAN_ROUTES_FAIL,
  SAVE_WORKPLAN_ROUTES_START,
  SAVE_WORKPLAN_ROUTES_SUCCESS,
  SAVE_WORKPLAN_RULE_FAIL,
  SAVE_WORKPLAN_RULE_START,
  SAVE_WORKPLAN_RULE_SUCCESS,
  SAVE_WORKPLAN_START,
  SAVE_WORKPLAN_SUCCESS,
  SAVE_WORKPLAN_THRESHOLD_FAIL,
  SAVE_WORKPLAN_THRESHOLD_START,
  SAVE_WORKPLAN_THRESHOLD_SUCCESS,
  SELECT_WORKPLAN,
  SET_FILTER_TAB_VALUE,
  SET_WORKPLAN_ALL_FILTER,
  SET_WORKPLAN_FILTER,
  WORKPLAN_DASHBOARD_DELETE_FAIL,
  WORKPLAN_DASHBOARD_DELETE_START,
  WORKPLAN_DASHBOARD_DELETE_SUCCESS,
} from "../Action/types.js";
import { translate } from "@/helpers/common.js";

const initialState = {
  totalContainers: 0,
  lastExecutionDate: null,
  destinations: [],
  driverList: [],
  zones: [],
  containers: [],
  expand: false,
  createPolicy: false,
  containerOptions: [],

  vechiles: [],
  dumpingStations: [],
  cityPolygon: null,
  zonePolygon: null,
  userFilterData: null,
  containersData: null,
  locationsData: [],
  locations: [],
  cityData: [],
  zonesData: [],
  vss_plates: [],

  liftData: [],
  binData: [],
  dumpingStationsData: [],
  selectedContainers: [],
  selectedCity: [],
  selectedRegion: [],
  selectedSite: [],
  selectedZone: [],
  selectedVechile: [],
  selectedLocation: [],
  selectedMapCity: [],
  selectedMapZone: [],
  selectedMapVechile: [],
  selectedMapLocation: [],
  selectedDumpingStation: [],
  editWorkplan: null,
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
  selectedCapacityOptions: [],
  selectBinPositionOptions: [],
  selectBinColorOptions: [],
  selectBinSizeOptions: [],
  selectLiftStatusOptions: [],

  loading: false,
  filterTabValue: 0,
  favoriteLoading: false,
  mapLoading: false,
  start_date: moment().format("YYYY-MM-DD"),
  end_date: null,
  start_time: {
    hours: "12",
    minutes: "00",
    type: "am",
  },
  repeat: "DAY",
  currentWpReportDate: moment().format("YYYY-MM-DD"),
  period: 1,
  day_week_month: [],
  containers_quote: 0,
  workplanList: [],
  selectedWorkplan: null,
  name: "Workplan 0",
  type: "container",
  typeOptions: ["container", "truck", "containerGroup"],
  lifts_quote: 0,
  bins_quote: 0,
  disposal_city: [],
  disposal_zone: [],
  disposal_vehicle: [],
  driver: null,
  container_alarm: ["FULL_ALARM"],

  containerAlarmsOptions: [
    {
      name: "FULL_ALARM",
      value: "FULL_ALARM",
    },
    {
      name: "FALL_ALARM",
      value: "FALL_ALARM",
    },
    {
      name: "CONTAINER_OFFLINE",
      value: "CONTAINER_OFFLINE",
    },
    {
      name: "MUST_COLLECTED",
      value: "MUST_COLLECTED",
    },
  ],

  bestRoute: true,
  showWorkplanRoute: false,
  previewWorkplan: false,
  containerList: [],
  containerSensorData: [],
  custom_full_alarm: 0,
  assignedVechile: [],
  is_active: "driver",
  isCompareMode: false,
  activeDriver: null,
  compareWorkplan: {
    compareWorkplanList: [],
    totalCount: 0,
  },
  drivers: null,
  summary: {
    summaryWorkplanReport: [],
    totalCount: 0,
  },
  detailed: {
    detailedWorkplanReport: [],
    totalCount: 0,
  },
  executedData: null,
  containerGroupOptions: [],

  containergroupResponse: [],
  containerGroup: [],
  previewMode: false,
  multiType: [],
  thresholdTab: 0,
  performanceGroupBy: "year",
  performanceData: [],
  performanceContainerCollection: false,
  selectedDriverGraph: [],
  selectedVehicleGraph: [],
  selectedCustomerGraph: [],
  selectedCities: [],
  selectedSites: [],
  selectedRegions: [],
  selectedZones: [],
  vehicleData: [],
  performanceContainerCount: 0,
  routeLoading: false,
  actualRoute: [],

  searchWord: "",
  searchCity: [],
  searchSite: [],
  searchZone: [],
  searchRegion: [],
  searchStatus: [],
  searchCustomer: [],
  searchVehicle: [],
  searchDriver: [],
  page: 0,
  searchDateFrom: moment().subtract(14, "days").format("YYYY-MM-DD"),
  searchDateTo: moment().format("YYYY-MM-DD"),
  searchWorkplanList: [],
  searchExecutedDate: null,
  totalPage: 0,
  workplanType: [
    {
      id: "ACTIVE",
      value: "ACTIVE",
      name: translate("ACTIVE"),
      color: "#0EA5E9",
    }, //workplan executed
    {
      id: "INACTIVE",
      value: "INACTIVE",
      name: translate("INACTIVE"),
      color: "#FFBC51",
    }, //workplan currently in_progress
    {
      id: "ENDED",
      value: "ENDED",
      name: translate("ENDED"),
      color: "#1CB000",
    }, //workplan ended
    {
      id: "IN_PROGRESS",
      value: "IN_PROGRESS",
      name: translate("IN PROGRESS"),
      color: "#9B35CB",
    }, //workplan not scheduled for today or not executed
  ],
  searchPeriod: null,
  target: {
    stateActiveTasks: ["collectedContainerNumber"],
    collectedContainerNumber: [0, 0],
    collectedContainerPercentage: [0, 100],
    collectedWeight: [0, 30],
    workingHours: [0, 18],
  },
  containersCount: 100,
  limitation: {
    stateActiveTasks: [],
    time: [0, 24],
    weight: [0, 30],
  },
  priority: {
    stateActiveTasks: [],
    abovePercentage: [0, 70],
    aboveTon: [0, 600],
    dustbins: [],
  },
  threshold: {
    name: "", // required
    threshold_type: "FULL", //FULL / EMPTY / OFFLINE / SINCE_LAST_PICKUP
    active: false,
    work_plan: null,
    threshold_value: [0, 100],
    since_last_pickup_repeat_type: "DAY", // "WEEK"/"MONTH"
    since_last_pickup_repeat: 1,
    thresholdUnit: "null",
    rules: [],
    total_planned: 100,
  },
  thresholdList: [
    // {
    //   name: "threshold_7", // required
    //   threshold_type: "MUST_COLLECTED", //FULL / EMPTY / OFFLINE / SINCE_LAST_PICKUP
    //   min_threshold_value: 12,
    //   max_threshold_value: 21,
    //   // "since_last_pickup_repeat_type": "DAY", // "WEEK"/"MONTH"
    //   // "since_last_pickup_repeat": 1,
    //   rules: [1, 2],
    // },
  ],
  selectedThresholdList: [],
  ruleList: [],
  ruleLoading: false,
  thresholdLoading: false,
  // newRule: null,
  newRule: {
    containers: [],
    name: " ",
    regular_bin_vehicles: [],
    larger_container_vehicles: [],
    container_groups: [],
    container_sites: [],
    container_regions: [],
    type: "new",
  },
  selectedRuleList: [],
  allSelectedRuleList: [],
  selectedDriver: [],
  vehicleListing: [],
  inputVechiles: [],
  workplanName: "",
  selectedWorkplanCountainers: [],
  selectWorkplanLoading: false,
  selectWorkplanForEditLoading: false,
  FromInteractivePage: false,
  performanceLoading: false,
  editWorkplanPressed: true,
  completedDetails: null,
  activeWorkplanResult: null,
  activeTab: null,
  wasteOrigin: [
    {
      title: "Residential Containers",
      name: "Residential Containers",
      id: "RESIDENTIAL_CONTAINERS",
      img: regular,
      type: "truck",
    },
    {
      title: "Smart Dumpsters",
      name: "Smart Dumpsters",
      id: "SMART_DUMPSTERS",
      img: container,
      type: "container",
    },
    {
      title: "Commercial Dumpster",
      name: "Commercial Dumpster",
      id: "COMMERCIAL_DUMPSTER",
      img: largeContainer,
      type: "input3",
    },
    {
      title: "Weight-Monitor Trucks",
      name: "Weight-Monitor Trucks",
      id: "WEIGHT_MONITOR_TRUCKS",
      img: weight,
      type: "weightDisposal",
    },
    {
      title: "Crane Truck",
      name: "Crane Truck",

      img: crane,
      type: "crane",
    },
  ],
  is_overwrite_container_full_alarm: false,
  policyName: "",
  workplanPolicy: [],
  editWorkplanPolicy: null,
  selectedPolicy: [],
  managedRoute: [],
  selectedManagedRoute: [],
  assigned_containerCities: [],
  assigned_containerZones: [],
  assigned_containerGroup: [],
  assigned_containerRegion: [],
  assigned_containerSite: [],
  assigned_containers: [],
  assigned_vehicle: [],
  assigned_driver: [],
  containersCountLoading: false,
  plannedContainerCount:0,
  dynamicUpdate:false,
  allWorkplanList:[],
  activeWpTab:'all',
  update_type:'GRACEFUL',
  policy_update_type:'GRACEFUL',

};

const workplanReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_SELECTED_POLICY_START:
      return {
        ...state,
      };
    case FETCH_SELECTED_POLICY_SUCCESS:
      let newStateActiveTasks = [];
      let newCollectedContainerNumber = [0, 100];
      let newCollectedWeight = [0, 100];
      let newWorkingHr = [0, 24];
      if (action.payload?.target !== null) {
        newStateActiveTasks.push("collectedContainerNumber");
        newCollectedContainerNumber[1] = action.payload?.target;
      }
     

      return {
        ...state,
        policyName: action.payload?.name,
        is_overwrite_container_full_alarm:
          action.payload?.is_overwrite_container_full_alarm,
        selectedDriver: action.payload?.assigned_drivers ?? [],
        selectedVechile: action.payload?.assigned_vehicles ?? [],
        threshold:
          action.payload?.reason_choice &&
          action.payload?.reason_choice?.includes("MUST")
            ? {
                threshold_value: [0, 100],
                threshold_type: "MUST_COLLECTED",
              }
            : {
                threshold_value: [
                  0,
                  action.payload?.full_range ? action.payload?.full_range : 100,
                ],
                threshold_type: "FULL",
              },
        bestRoute: action.payload?.fastest_route,
        target: {
          stateActiveTasks: newStateActiveTasks,
          collectedContainerNumber: newCollectedContainerNumber,
          collectedContainerPercentage: [0, 100],
          collectedWeight: newCollectedWeight,
          workingHours: newWorkingHr,
          total_planned: action.payload?.total_planned ?? 100,
        },
        containers: action.payload?.containers,
        container_groups: action.payload?.container_groups,
        selectedManagedRoute: action.payload?.managed_routes ?? [],
        editWorkplanPolicy: action.payload,
      };
    case FETCH_SELECTED_POLICY_FAIL:
      return {
        ...state,
      };
    case SET_WORKPLAN_FILTER:
      return {
        ...state,
        [action?.payload?.name]: action?.payload?.value,
        loading: false,
      };
    case SET_WORKPLAN_ALL_FILTER:
      return {
        ...state,
        ...action.payload,
      };

    case RESET_WORKPLAN:
      return {
        ...state,

        previewMode: initialState?.previewMode,
        workplanName: initialState?.workplanName,
        selectedCity: initialState?.selectedCity,
        selectedRuleList: initialState.selectedRuleList,
        allSelectedRuleList: initialState.allSelectedRuleList,

        thresholdList: initialState?.thresholdList,
        selectedZone: initialState?.selectedZone,
        selectedSite: initialState?.selectedSite,
        selectedRegion: initialState?.selectedRegion,
        containerGroup: initialState?.containerGroup,

        target: initialState?.target,
        totalContainers: initialState?.totalContainers,
        lastExecutionDate: initialState?.lastExecutionDate,
        selectedContainers: initialState?.selectedContainers,
        selectedVehicle: initialState?.selectedVehicle,
        start_date: initialState?.start_date,
        end_date: initialState?.end_date,
        start_time: initialState?.start_time,
        repeat: initialState?.repeat,
        period: initialState?.period,

        type: initialState?.type,
        day_week_month: initialState.day_week_month,

        selectedDriver: initialState?.selectedDriver,
        selectedVechile: initialState?.selectedVechile,
        selectedPolicy: initialState?.selectedPolicy,
        selectedWorkplan: initialState?.selectedWorkplan,

        activeDriver: initialState.activeDriver ?? null,
        dashboardType: initialState.dashboardType,
        editWorkplan: null,
      };
    case RESET_WORKPLAN_FILTER:
      return {
        ...state,
        selectedMeasures: initialState.selectedMeasures,
        selectedCity: initialState.selectedCity,
        selectedZone: initialState.selectedZone,
        selectedVechile: initialState.selectedVechile,
        selectedContainers: initialState.selectedContainers,
        selectedLocation: initialState.selectedLocation,
        selectedDumpingStation: initialState.selectedDumpingStation,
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
        selectedWorkplan: null,
        disposal_city: initialState.disposal_city,
        disposal_vehicle: initialState.disposal_vehicle,
        disposal_zone: initialState.disposal_zone,
        driver: null,
        name: initialState.name,
        container_alarm: initialState.container_alarm,
        activeDriver: null,
        drivers: null,
        vehicles: null,
        editWorkplan: null,
      };
    case REMOVE_WORKPLAN_FILTER_DATA:
      return {
        ...initialState,
      };
    case FETCH_DRIVER_CONTAINER:
    case SAVE_WORKPLAN_START:
    case FETCH_WORKPLAN_START:
    case FETCH_WORKPLAN_DEFAULT_DATA_START:
    case WORKPLAN_DASHBOARD_DELETE_START:
    case FETCH_DRIVER_LIST_START:
    case EXECUTE_WORKPLAN_START:
    case ASSIGN_WORKPLAN_START:
    case COMPARE_WORKPLAN_START:
    case GET_SUMMARY_WORKPLAN_START:
    case GET_DETAILED_WORKPLAN_START:
      return {
        ...state,
        loading: true,
      };

    case GET_SUMMARY_WORKPLAN_SUCCESS:
      return {
        ...state,
        loading: false,
        summary: {
          summaryWorkplanReport: [...action.payload.data],
          totalCount: action.payload.count,
        },
      };

    case GET_DETAILED_WORKPLAN_SUCCESS:
      return {
        ...state,
        loading: false,
        detailed: {
          detailedWorkplanReport: [...action.payload.data],
          totalCount: action.payload.count,
        },
      };

    case ASSIGN_WORKPLAN_SUCCESS:
      let updatedWorkplan = state.workplanList;
      updatedWorkplan = updatedWorkplan.map((elem) => {
        if (elem?.id === action?.payload?.id) {
          return action?.payload;
        }
        return elem;
      });

      return {
        ...state,
        loading: false,
        workplanList: updatedWorkplan,
        selectedWorkplan:
          state.selectedWorkplan &&
          state.selectedWorkplan.id === action?.payload.id
            ? {
                ...state.selectedWorkplan,
                drivers: action?.payload.drivers ?? [],
                driver: action?.payload.driver ?? null,
                driver_id: action?.payload.driver_id ?? null,
                vehicle: action?.payload?.vehicle ?? null,
                vehicle_id: action?.payload?.vehicle_id ?? null,
                vehicles: action?.payload?.vehicles ?? [],
                is_active: action?.payload?.is_active,
              }
            : null,
      };

    case EXECUTE_WORKPLAN_SUCCESS:
      let updatedWorkplan1 = state.searchWorkplanList;
      updatedWorkplan1 = updatedWorkplan1.map((elem) => {
        if (elem?.id === action?.payload?.id) {
          return {
            ...elem,
            last_schedule_date: action?.payload.last_schedule_date,
            next_schedule_date: action?.payload.next_schedule_date,
            status: action?.payload?.status,
          };
        }
        return elem;
      });
      return {
        ...state,
        loading: false,
        searchWorkplanList: updatedWorkplan1,
        selectedWorkplan:
          state.selectedWorkplan &&
          state.selectedWorkplan.id === action?.payload.id
            ? {
                ...state.selectedWorkplan,
                last_schedule_date: action?.payload.last_schedule_date,
                next_schedule_date: action?.payload.next_schedule_date,
                status: action?.payload?.status,
              }
            : null,
      };
    case FETCH_WORKPLAN_DEFAULT_DATA_SUCCESS:
      return {
        ...state,
        ...action.payload,
        loading: false,
      };
    case FETCH_DEFAULT_DATA_FAIL:
      return {
        ...state,
        loading: false,
        reportsData: initialState.reportsData,
      };

    case FAVORITE_DASHBOARD_DELETE_START:
    case FETCH_FAVORITE_DASHBOARD_START:
    case FAVORITE_DASHBOARD_START:
      return {
        ...state,
        favoriteLoading: true,
      };
    case FETCH_WORKPLAN_SUCCESS:
      console.log("workplanlist", action.payload);
      return {
        ...state,
        loading: false,
        searchWorkplanList: action.payload.results,
        totalPage: Math.ceil(action.payload.total / 10),
      };

    case SAVE_WORKPLAN_SUCCESS:
      let finalWorkplan = state.searchWorkplanList;
      if (action.payload?.edit) {
        finalWorkplan = finalWorkplan.map((elem) => {
          if (elem?.id === action?.payload?.id) {
            return action?.payload;
          }
          return elem;
        });
      }
      return {
        ...state,
        loading: false,
        searchWorkplanList: finalWorkplan,
        selectedWorkplan:
          state.selectedWorkplan &&
          state.selectedWorkplan.id === action?.payload.id
            ? action?.payload
            : null,
      };

    case COMPARE_WORKPLAN_SUCCESS:
      return {
        ...state,
        compareWorkplan: {
          compareWorkplanList: action.payload.data,
          totalCount: action.payload.count,
        },
        loading: false,
      };
    case FETCH_DRIVER_LIST_FAIL:
    case SAVE_WORKPLAN_FAIL:
    case FETCH_WORKPLAN_FAIL:
    case WORKPLAN_DASHBOARD_DELETE_FAIL:
    case FETCH_DRIVER_CONTAINER_FAIL:
    case EXECUTE_WORKPLAN_FAIL:
    case ASSIGN_WORKPLAN_FAIL:
    case GET_SUMMARY_WORKPLAN_FAIL:
    case GET_DETAILED_WORKPLAN_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case COMPARE_WORKPLAN_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
        compareWorkplanList: [],
      };

    case SET_FILTER_TAB_VALUE:
      return {
        ...state,
        filterTabValue: action.payload,
      };
    case WORKPLAN_DASHBOARD_DELETE_SUCCESS:
      return {
        ...state,
        loading: false,
        searchWorkplanList: state.searchWorkplanList.filter(
          (elem) => elem?.id !== action.payload
        ),
        selectedWorkplan:
          action.payload === state.favorite?.id ? null : state?.favorite,
      };
    case SELECT_WORKPLAN:
      const selected = state.workplanList.find(
        (el) => el?.id === action.payload.id
      );
      return {
        ...state,
        selectedWorkplan: {
          ...selected,
          filteredContainerList: action.payload.data ?? [],
        },
      };
    case FETCH_DRIVER_LIST_SUCCESS:
      return {
        ...state,
        driverList: action.payload,
      };
    case FETCH_DRIVER_CONTAINER_SUCCESS:
      return {
        ...state,
        containerList: action.payload,
      };
    case GET_SUMMARY_DOWNLOAD_DATA:
      return {
        ...state,
        summaryDownloadData: action.payload,
      };

    case ADD_NOTE_WORKPLAN_START:
      return {
        ...state,
        noteLoading: true,
      };
    case ADD_NOTE_WORKPLAN_SUCCESS:
      let list = [];
      list = state.compareWorkplan.compareWorkplanList;
      const selectedIndex = list.findIndex(
        (el) =>
          el?.WORK_PLAN_SCHEDULE_ID === action.payload?.WORK_PLAN_SCHEDULE_ID
      );
      if (selectedIndex !== -1) {
        list[selectedIndex] = {
          ...list[selectedIndex],
          NOTES: action.payload?.note,
        };
      }
      return {
        ...state,
        noteLoading: false,
        compareWorkplan: {
          compareWorkplanList: list,
        },
      };
    case ADD_NOTE_WORKPLAN_FAIL:
      return {
        ...state,
        noteLoading: false,
      };
    case FETCH_WORKPLAN_PERFORMANCE_START:
      return {
        ...state,
        performanceLoading: true,
      };
    case FETCH_WORKPLAN_PERFORMANCE_SUCCESS:
      return {
        ...state,
        performanceData: action.payload,
        performanceContainerCount: action.payload,
        performanceLoading: false,
      };
    case FETCH_WORKPLAN_PERFORMANCE_FAIL:
      return {
        ...state,
        vehicleData: [],
        performanceLoading: false,
      };
    case FETCH_WORKPLAN_VEHICLE_DATA_SUCCESS:
      return {
        ...state,
        vehicleData: action.payload,
      };

    case FETCH_WORKPLAN_ACTUAL_ROUTE_START:
      return {
        ...state,
        routeLoading: true,
      };
    case FETCH_WORKPLAN_ACTUAL_ROUTE_SUCCESS:
      return {
        ...state,
        routeLoading: false,
        actualRoute: action.payload,
      };
    case FETCH_WORKPLAN_ACTUAL_ROUTE_FAIL:
      return {
        ...state,
        routeLoading: false,
        actualRoute: [],
      };
    case FETCH_WORKPLAN_THRESHOLD_START:
      return {
        ...state,
        thresholdLoading: true,
      };
    case FETCH_WORKPLAN_THRESHOLD_SUCCESS:
      return {
        ...state,
        thresholdLoading: false,
        thresholdList: action.payload,
      };
    case FETCH_WORKPLAN_THRESHOLD_FAIL:
      return {
        ...state,
        thresholdLoading: false,
      };

    case SAVE_WORKPLAN_THRESHOLD_START:
      return {
        ...state,
        thresholdLoading: true,
      };
    case SAVE_WORKPLAN_THRESHOLD_SUCCESS:
      return {
        ...state,
        thresholdLoading: false,
        thresholdList: [...state.thresholdList, action.payload],
        threshold: {
          name: "", // required
          threshold_type: "FULL", //FULL / EMPTY / OFFLINE / SINCE_LAST_PICKUP
          min_threshold_value: 0,
          max_threshold_value: 20,
          since_last_pickup_repeat_type: "DAY", // "WEEK"/"MONTH"
          since_last_pickup_repeat: 1,
        },
      };
    case SAVE_WORKPLAN_THRESHOLD_FAIL:
      return {
        ...state,
        thresholdLoading: false,
      };
    case FETCH_WORKPLAN_RULE_START:
      return {
        ...state,
        ruleLoading: true,
      };
    case FETCH_WORKPLAN_RULE_SUCCESS:
      return {
        ...state,
        ruleLoading: false,
        ruleList: action.payload,
      };
    case FETCH_WORKPLAN_RULE_FAIL:
      return {
        ...state,
        ruleLoading: false,
      };

    case SAVE_WORKPLAN_RULE_START:
      return {
        ...state,
        ruleLoading: true,
      };
    case SAVE_WORKPLAN_RULE_SUCCESS:
      return {
        ...state,
        ruleLoading: false,
        ruleList: [
          action.payload,

          ...state.ruleList?.filter((el) => el.id !== action.payload.id),
        ],
        newRule: {
          containers: [],
          name: "",
          fleet_vehicles: [],
          containers_groups: [],
          container_regions: [],
          type: "new",
        },
      };
    case SAVE_WORKPLAN_RULE_FAIL:
      return {
        ...state,
        ruleLoading: false,
      };
    case DELETE_WORKPLAN_RULE_SUCCESS:
      return {
        ...state,
        ruleLoading: false,
        ruleList: action.payload,
        newRule: {
          containers: [],
          name: "",
          fleet_vehicles: [],
          containers_groups: [],
          container_regions: [],
          type: "new",
        },
      };
    case DELETE_WORKPLAN_RULE_START:
      return {
        ...state,
        ruleLoading: true,
      };
    case DELETE_WORKPLAN_RULE_FAIL:
      return {
        ...state,
        ruleLoading: false,
      };
    case DELETE_WORKPLAN_THRESHOLD_SUCCESS:
      return {
        ...state,
        thresholdLoading: false,
        thresholdList: action.payload,
        threshold: {
          name: "", // required
          threshold_type: "FULL", //FULL / EMPTY / OFFLINE / SINCE_LAST_PICKUP
          min_threshold_value: 12,
          max_threshold_value: 21,
          since_last_pickup_repeat_type: "DAY", // "WEEK"/"MONTH"
          since_last_pickup_repeat: 1,
          rules: [1, 2],
        },
      };
    case DELETE_WORKPLAN_THRESHOLD_START:
      return {
        ...state,
        thresholdLoading: true,
      };
    case DELETE_WORKPLAN_THRESHOLD_FAIL:
      return {
        ...state,
        thresholdLoading: false,
      };

    case FETCH_WORKPLAN_ROUTES_START:
      return {
        ...state,
        managedRouteLoading: true,
      };
    case FETCH_WORKPLAN_ROUTES_SUCCESS:
      return {
        ...state,
        managedRouteLoading: false,
        managedRoute: action.payload,
      };
    case FETCH_WORKPLAN_ROUTES_FAIL:
      return {
        ...state,
        managedRouteLoading: false,
      };
    case SAVE_WORKPLAN_ROUTES_START:
      return {
        ...state,
        managedRouteLoading: true,
      };
    case DELETE_WORKPLAN_ROUTES_START:
      return {
        ...state,
        managedRouteLoading: true,
      };
    case DELETE_WORKPLAN_ROUTES_SUCCESS:
      return {
        ...state,
        managedRouteLoading: false,
        managedRoute: state.managedRoute.filter(
          (el) => el?.id !== action?.payload?.id
        ),
      };
    case DELETE_WORKPLAN_ROUTES_FAIL:
      return {
        ...state,
        managedRouteLoading: false,
      };
    case SAVE_WORKPLAN_ROUTES_START:
      return {
        ...state,
        managedRouteLoading: true,
      };
    case SAVE_WORKPLAN_ROUTES_SUCCESS:
      let routeIndex = state.managedRoute?.findIndex(
        (d) => d?.id === action.payload?.id
      );
      let oldRoute = state.managedRoute;
      if (routeIndex !== -1) {
        oldRoute[routeIndex] = action?.payload;
      }

      return {
        ...state,
        managedRouteLoading: false,
        managedRoute:
          routeIndex !== -1
            ? [...oldRoute]
            : [action.payload, ...state.managedRoute],
      };

    case SAVE_WORKPLAN_ROUTES_FAIL:
      return {
        ...state,
        managedRouteLoading: false,
      };
    case SAVE_WORKPLAN_POLICY_START:
      return {
        ...state,
        workplanPolicyLoading: true,
      };

    case SAVE_WORKPLAN_POLICY_SUCCESS:
      let policyIndex = state.workplanPolicy?.findIndex(
        (d) => d?.id === action.payload?.id
      );
      let oldPolicy = state.workplanPolicy;
      if (policyIndex !== -1) {
        oldPolicy[policyIndex] = action?.payload;
      }
      console.log("policyIndex", policyIndex, action.payload, oldPolicy);

      return {
        ...state,
        workplanPolicyLoading: false,
        workplanPolicy:
          policyIndex !== -1
            ? [...oldPolicy]
            : [action.payload, ...state.workplanPolicy],
        selectedPolicy:
          policyIndex !== -1
            ? state.selectedPolicy.map((d) =>
                d?.id === action.payload?.id ? action.payload : d
              )
            : state.selectedPolicy,
        editWorkplanPolicy: null,
        selectedManagedRoute: [],
        policyName: initialState?.name,
        is_overwrite_container_full_alarm:
          initialState?.is_overwrite_container_full_alarm,
        selectedDriver: initialState?.selectedDriver ?? [],
        selectedVechile: initialState?.selectedVechile ?? [],
        threshold: initialState.threshold,
        bestRoute: initialState?.fastest_route,
        target: initialState.target,
        containers: initialState?.containers,
        container_groups: initialState?.container_groups,
      };
    case SAVE_WORKPLAN_POLICY_FAIL:
      return {
        ...state,
        workplanPolicyLoading: false,
        error: action.payload,
      };
    case RESET_WORKPLAN_POLICY:
      return {
        ...state,
        workplanPolicyLoading: false,
        editWorkplanPolicy: null,
        selectedManagedRoute: [],
        policyName: initialState?.name,
        is_overwrite_container_full_alarm:
          initialState?.is_overwrite_container_full_alarm,
        selectedDriver: initialState?.selectedDriver ?? [],
        selectedVechile: initialState?.selectedVechile ?? [],
        threshold: initialState.threshold,
        bestRoute: initialState?.fastest_route,
        target: initialState.target,
        containers: initialState?.containers,
        container_groups: initialState?.container_groups,
      };

    case FETCH_WORKPLAN_POLICY_START:
      return {
        ...state,
        workplanPolicyLoading: true,
      };

    case FETCH_WORKPLAN_POLICY_SUCCESS:
      return {
        ...state,
        workplanPolicyLoading: false,
        workplanPolicy: action.payload,
      };
    case FETCH_WORKPLAN_POLICY_FAIL:
      return {
        ...state,
        workplanPolicyLoading: false,
        error: action.payload,
      };

    case DELETE_WORKPLAN_POLICY_START:
      return {
        ...state,
        workplanPolicyLoading: true,
      };

    case DELETE_WORKPLAN_POLICY_SUCCESS:
      return {
        ...state,
        workplanPolicyLoading: false,
        workplanPolicy: state.workplanPolicy.filter(
          (el) => el?.id !== action?.payload?.id
        ),
      };
    case DELETE_WORKPLAN_POLICY_FAIL:
      return {
        ...state,
        workplanPolicyLoading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
export default workplanReducer;
