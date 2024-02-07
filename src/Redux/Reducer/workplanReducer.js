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
  FETCH_WORKPLAN_ACTUAL_ROUTE_FAIL,
  FETCH_WORKPLAN_ACTUAL_ROUTE_START,
  FETCH_WORKPLAN_ACTUAL_ROUTE_SUCCESS,
  FETCH_WORKPLAN_DEFAULT_DATA_START,
  FETCH_WORKPLAN_DEFAULT_DATA_SUCCESS,
  FETCH_WORKPLAN_FAIL,
  FETCH_WORKPLAN_PERFORMANCE_FAIL,
  FETCH_WORKPLAN_PERFORMANCE_START,
  FETCH_WORKPLAN_PERFORMANCE_SUCCESS,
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
  SAVE_WORKPLAN_FAIL,
  SAVE_WORKPLAN_POLICY_FAIL,
  SAVE_WORKPLAN_POLICY_START,
  SAVE_WORKPLAN_POLICY_SUCCESS,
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
  searchDateFrom: moment("2023-01-01").startOf("year").format("YYYY-MM-DD"),
  searchDateTo: moment("2023-01-01").endOf("year").format("YYYY-MM-DD"),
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
    threshold_type: "Full", //FULL / EMPTY / OFFLINE / SINCE_LAST_PICKUP
    active: false,
    work_plan: null,
    thresholdValue: [50, 100],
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
      img: regular,
      type: "truck",
    },
    {
      title: "Smart Dumpsters",
      name: "Smart Dumpsters",
      img: container,
      type: "container",
    },
    {
      title: "Commercial Dumpster",
      name: "Commercial Dumpster",
      img: largeContainer,
      type: "input3",
    },
    {
      title: "Weight-Monitor Trucks",
      name: "Weight-Monitor Trucks",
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
  workplanPolicy: [
    {
      id: 2,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T07:51:46.402737Z",
      updated_at: "2024-02-04T07:51:46.402749Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 3,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T07:55:00.151421Z",
      updated_at: "2024-02-04T07:55:00.151443Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 4,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:03:08.279845Z",
      updated_at: "2024-02-04T08:03:08.279857Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 5,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:04:28.114987Z",
      updated_at: "2024-02-04T08:04:28.114997Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 6,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:04:45.429044Z",
      updated_at: "2024-02-04T08:04:45.429054Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 7,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:04:58.820586Z",
      updated_at: "2024-02-04T08:04:58.820599Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 8,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:11:47.629142Z",
      updated_at: "2024-02-04T08:11:47.629152Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 9,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:15:10.348863Z",
      updated_at: "2024-02-04T08:15:10.348873Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 10,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:16:56.858650Z",
      updated_at: "2024-02-04T08:16:56.858660Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 11,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:17:19.953998Z",
      updated_at: "2024-02-04T08:17:19.954010Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 12,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:19:48.878690Z",
      updated_at: "2024-02-04T08:19:48.878704Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 13,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:20:22.859879Z",
      updated_at: "2024-02-04T08:20:22.859889Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 14,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:21:50.302543Z",
      updated_at: "2024-02-04T08:21:50.302553Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 15,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:22:35.741779Z",
      updated_at: "2024-02-04T08:22:35.741788Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 16,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:23:04.435421Z",
      updated_at: "2024-02-04T08:23:04.435434Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 17,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: {
        id: 25,
        time: "00:00:00",
        truck_weight: 30.0,
        created_at: "2024-02-04T06:49:42.210986Z",
        updated_at: "2024-02-04T06:49:42.210996Z",
        created_by: 9,
      },
      priority: {
        id: 14,
        created_at: "2023-09-14T06:48:54.644887Z",
        updated_at: "2023-09-14T06:48:54.644914Z",
        full_priority: "HIGH_PRIORITY",
        must_priority: "MODERATE_PRIORITY",
        offline_priority: "LOW_PRIORITY",
        last_priority: "MEDIUM_PRIORITY",
        container_fullness: null,
        container_weight_above_percent: null,
        container_weight_above_kg_ton: null,
        created_by: 1,
      },
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:25:03.886841Z",
      updated_at: "2024-02-04T08:25:03.939410Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 18,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:25:26.444825Z",
      updated_at: "2024-02-04T08:25:26.444834Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 19,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: {
        id: 25,
        time: "00:00:00",
        truck_weight: 30.0,
        created_at: "2024-02-04T06:49:42.210986Z",
        updated_at: "2024-02-04T06:49:42.210996Z",
        created_by: 9,
      },
      priority: {
        id: 14,
        created_at: "2023-09-14T06:48:54.644887Z",
        updated_at: "2023-09-14T06:48:54.644914Z",
        full_priority: "HIGH_PRIORITY",
        must_priority: "MODERATE_PRIORITY",
        offline_priority: "LOW_PRIORITY",
        last_priority: "MEDIUM_PRIORITY",
        container_fullness: null,
        container_weight_above_percent: null,
        container_weight_above_kg_ton: null,
        created_by: 1,
      },
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:27:59.922838Z",
      updated_at: "2024-02-04T08:27:59.966534Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 20,
      managed_routes: [],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:28:55.681875Z",
      updated_at: "2024-02-04T08:28:55.681885Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 21,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: {
        id: 25,
        time: "00:00:00",
        truck_weight: 30.0,
        created_at: "2024-02-04T06:49:42.210986Z",
        updated_at: "2024-02-04T06:49:42.210996Z",
        created_by: 9,
      },
      priority: {
        id: 14,
        created_at: "2023-09-14T06:48:54.644887Z",
        updated_at: "2023-09-14T06:48:54.644914Z",
        full_priority: "HIGH_PRIORITY",
        must_priority: "MODERATE_PRIORITY",
        offline_priority: "LOW_PRIORITY",
        last_priority: "MEDIUM_PRIORITY",
        container_fullness: null,
        container_weight_above_percent: null,
        container_weight_above_kg_ton: null,
        created_by: 1,
      },
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:31:24.363003Z",
      updated_at: "2024-02-04T08:31:24.409243Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 22,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: {
        id: 25,
        time: "00:00:00",
        truck_weight: 30.0,
        created_at: "2024-02-04T06:49:42.210986Z",
        updated_at: "2024-02-04T06:49:42.210996Z",
        created_by: 9,
      },
      priority: {
        id: 14,
        created_at: "2023-09-14T06:48:54.644887Z",
        updated_at: "2023-09-14T06:48:54.644914Z",
        full_priority: "HIGH_PRIORITY",
        must_priority: "MODERATE_PRIORITY",
        offline_priority: "LOW_PRIORITY",
        last_priority: "MEDIUM_PRIORITY",
        container_fullness: null,
        container_weight_above_percent: null,
        container_weight_above_kg_ton: null,
        created_by: 1,
      },
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:32:41.092358Z",
      updated_at: "2024-02-04T08:32:41.129915Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 23,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: {
        id: 25,
        time: "00:00:00",
        truck_weight: 30.0,
        created_at: "2024-02-04T06:49:42.210986Z",
        updated_at: "2024-02-04T06:49:42.210996Z",
        created_by: 9,
      },
      priority: {
        id: 14,
        created_at: "2023-09-14T06:48:54.644887Z",
        updated_at: "2023-09-14T06:48:54.644914Z",
        full_priority: "HIGH_PRIORITY",
        must_priority: "MODERATE_PRIORITY",
        offline_priority: "LOW_PRIORITY",
        last_priority: "MEDIUM_PRIORITY",
        container_fullness: null,
        container_weight_above_percent: null,
        container_weight_above_kg_ton: null,
        created_by: 1,
      },
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T08:33:24.545655Z",
      updated_at: "2024-02-04T08:33:24.584277Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 25,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: {
        id: 25,
        time: "00:00:00",
        truck_weight: 30.0,
        created_at: "2024-02-04T06:49:42.210986Z",
        updated_at: "2024-02-04T06:49:42.210996Z",
        created_by: 9,
      },
      priority: {
        id: 14,
        created_at: "2023-09-14T06:48:54.644887Z",
        updated_at: "2023-09-14T06:48:54.644914Z",
        full_priority: "HIGH_PRIORITY",
        must_priority: "MODERATE_PRIORITY",
        offline_priority: "LOW_PRIORITY",
        last_priority: "MEDIUM_PRIORITY",
        container_fullness: null,
        container_weight_above_percent: null,
        container_weight_above_kg_ton: null,
        created_by: 1,
      },
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 66.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 50.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T09:15:17.357009Z",
      updated_at: "2024-02-04T09:15:17.490658Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 26,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: {
        id: 25,
        time: "00:00:00",
        truck_weight: 30.0,
        created_at: "2024-02-04T06:49:42.210986Z",
        updated_at: "2024-02-04T06:49:42.210996Z",
        created_by: 9,
      },
      priority: {
        id: 14,
        created_at: "2023-09-14T06:48:54.644887Z",
        updated_at: "2023-09-14T06:48:54.644914Z",
        full_priority: "HIGH_PRIORITY",
        must_priority: "MODERATE_PRIORITY",
        offline_priority: "LOW_PRIORITY",
        last_priority: "MEDIUM_PRIORITY",
        container_fullness: null,
        container_weight_above_percent: null,
        container_weight_above_kg_ton: null,
        created_by: 1,
      },
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [
        {
          id: 123,
          container_name: "264",
        },
      ],
      reason_choice: "FULL",
      full_range: 66.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 50.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-04T09:15:24.198204Z",
      updated_at: "2024-02-04T09:15:24.298839Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 27,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: null,
      priority: null,
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [],
      reason_choice: "FULL",
      full_range: 60.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 60.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-05T05:45:38.305978Z",
      updated_at: "2024-02-05T05:45:38.305990Z",
      created_by: 9,
      container_groups: [],
    },
    {
      id: 28,
      managed_routes: [
        {
          id: 18,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
        {
          id: 19,
          start_point_address: {
            id: 56,
            name: "LOC 55",
          },
          end_point_address: {
            id: 56,
            name: "LOC 55",
          },
          created_at: "2024-02-04 02:45:52",
          updated_at: "2024-02-04 02:45:52",
          name: "managed route 3_edit",
          created_by: 9,
        },
      ],
      limitation: {
        id: 25,
        time: "00:00:00",
        truck_weight: 30.0,
        created_at: "2024-02-04T06:49:42.210986Z",
        updated_at: "2024-02-04T06:49:42.210996Z",
        created_by: 9,
      },
      priority: {
        id: 14,
        created_at: "2023-09-14T06:48:54.644887Z",
        updated_at: "2023-09-14T06:48:54.644914Z",
        full_priority: "HIGH_PRIORITY",
        must_priority: "MODERATE_PRIORITY",
        offline_priority: "LOW_PRIORITY",
        last_priority: "MEDIUM_PRIORITY",
        container_fullness: null,
        container_weight_above_percent: null,
        container_weight_above_kg_ton: null,
        created_by: 1,
      },
      assigned_drivers: [],
      assigned_vehicles: [],
      containers: [
        {
          id: 123,
          container_name: "264",
        },
      ],
      reason_choice: "FULL",
      full_range: 66.0,
      is_overwrite_container_full_alarm: false,
      collection_container_number: 60.0,
      collection_container_weight: 50.0,
      working_hour: 2.0,
      fastest_route: true,
      name: "test",
      created_at: "2024-02-05T05:46:16.071066Z",
      updated_at: "2024-02-05T05:46:16.232575Z",
      created_by: 9,
      container_groups: [],
    },
  ],
};

const workplanReducer = (state = initialState, action) => {
  switch (action.type) {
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
      } else {
        finalWorkplan = [action.payload, ...state.searchWorkplanList];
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
          threshold_type: "Full", //FULL / EMPTY / OFFLINE / SINCE_LAST_PICKUP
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
          threshold_type: "Full", //FULL / EMPTY / OFFLINE / SINCE_LAST_PICKUP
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

    case SAVE_WORKPLAN_POLICY_START:
      return {
        ...state,
        workplanPolicyLoading: true,
      };

    case SAVE_WORKPLAN_POLICY_SUCCESS:
      return {
        ...state,
        workplanPolicyLoading: false,
      };
    case SAVE_WORKPLAN_POLICY_FAIL:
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
