import { isEmpty } from 'lodash';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes, useLocation, } from 'react-router-dom';
import loadable from '@loadable/component';
import { fetchDefaultData, fetchFavoriteDashboard } from '../Redux/Action/filterAction';
import { fetchDefaultData as fetchMapDefaultData } from '../Redux/Action/mapAction';
import { fetchDefaultData as fetchWorkplanDefaultData } from '../Redux/Action/workplanAction';
import { onFetchDriverContainer } from '../Redux/Action/workplanDriverAction';


import useSetFilterFromQuery from '../hooks/useSetFilterFromQuery';
import { PrivateRoute } from './PrivateRoutes';
import { PublicRoute } from './PublicRoutes';
import "react-toastify/dist/ReactToastify.css";

import "../Css/create.css";
import "../Css/LocationTable.css";
import "../Css/ZoneTypes.css";
import "../Css/HomeScreen.css";
import "../Css/AdminDashboard.css";
import "../Css/Bins.css";
import "../Css/Cities.css";
import "../Css/Contracts.css";
import "../Css/Customertypes.css";
import "../Css/Customers.css";
import "../Css/Dashboard.css";
import "../Css/Drivers.css";
import "../Css/HomeScreen.css";
import "../Css/LocationTable.css";
import "../Css/LocationTypeGroup.css";
import "../Css/LocationTypes.css";
import "../Css/Login.css";
import "../Css/Mapboxmap.css";
import "../Css/Mapboxviewmap.css";
import "../Css/Objects.css";
import "../Css/PolygonGoogleMap.css";
import "../Css/Roles.css";
import "../Css/UserList.css";
import "../Css/UserVerify.css";
import "../Css/VehicleGroups.css";
import "../Css/Vehicles.css";
import "../Css/Zones.css";
import "../Css/ZonesGroups.css";
import "../Css/ZoneTypes.css";
import "../Css/container.css";




const AdminContract = loadable(() => import('../Pages/AdminDashboard/contract'));
const CustomFields = loadable(() => import('../Pages/AdminDashboard/customfields'));
const General = loadable(() => import('../Pages/AdminDashboard/general'));
const Setup = loadable(() => import('../Pages/AdminDashboard/setup'));
const SLA = loadable(() => import('../Pages/AdminDashboard/sla'));
const Bins = loadable(() => import('../Pages/Bins'));
const Cities = loadable(() => import('../Pages/Cities'));
const Contracts = loadable(() => import('../Pages/Contracts'));
const Customers = loadable(() => import('../Pages/Customers'));
const Customertypes = loadable(() => import('../Pages/Customertypes'));
const Dashboard = loadable(() => import('../Pages/Dashboard1.1'));
const MapDashboard = loadable(() => import('../Pages/MapFilter'));
const Drivers = loadable(() => import('../Pages/Drivers'));
const Location = loadable(() => import('../Pages/Location'));
const LocationTypeGroup = loadable(() => import('../Pages/LocationTypeGroup'));
const LocationTypes = loadable(() => import('../Pages/LocationTypes'));
const Login = loadable(() => import('../Pages/Login'));
const Objects = loadable(() => import('../Pages/Objects'));
const ObjectsProperties = loadable(() => import('../Pages/Objects/ObjectsProperties'));
const ObjectsTypes = loadable(() => import('../Pages/Objects/ObjectsTypes'));
const Places = loadable(() => import('../Pages/Places'));
const Register = loadable(() => import('../Pages/Register'));
const Reports = loadable(() => import('../Pages/Reports'));
const Roles = loadable(() => import('../Pages/Roles'));
const UserVerify = loadable(() => import('../Pages/UserVerify'));
const Users = loadable(() => import('../Pages/Users'));
const GeneralSettings = loadable(() => import('../Pages/Users/generalSettings'));
const Profile = loadable(() => import('../Pages/Users/profile'));
const UserDetails = loadable(() => import('../Pages/Users/userdetails'));
const VehicleGroups = loadable(() => import('../Pages/VehicleGroups'));
const Vehicles = loadable(() => import('../Pages/Vehicles'));
const ZoneGroups = loadable(() => import('../Pages/ZoneGroups'));
const ZoneTypes = loadable(() => import('../Pages/ZoneTypes'));
const Zones = loadable(() => import('../Pages/Zones'));
const Workplan = loadable(() => import('../Pages/Workplan'));
const Container = loadable(() => import("../Pages/Container"));
const ContainerGroup = loadable(() => import("../Pages/ContainerGroup"));
const ContainerType = loadable(() => import("../Pages/ContainerType"));
const DriverLogin = loadable(() => import('../Pages/DriverLogin'));
const DriverDashboard = loadable(() => import('../Pages/DriverDashboard'));


const SetPassword = loadable(() => import("../Pages/Users/SetPassword"));


export default function RoutesWrapper() {
  const { isLoggedIn } = useSelector((state) => state.authReducer);
  const dispatch = useDispatch();
  const router = useLocation()
  useSetFilterFromQuery()
  const {
    vechiles,
    destinations,
    loading
  } = useSelector((state) => state.filterReducer);

  const {
    vechiles: mapVechiles,
    destinations: mapDestinations,
    loading: mapLoading
  } = useSelector((state) => state.mapReducer);




  useEffect(() => {

    if (router.pathname.includes('/workplan')) {

      if (isEmpty(mapDestinations) && isEmpty(mapVechiles) && !mapLoading && isLoggedIn) {
        console.log('router.pathname', router.pathname.includes('/workplan'))
        dispatch(fetchMapDefaultData());
        dispatch(fetchWorkplanDefaultData());


      }

    } else if (router.pathname.includes('/driver-dashboard')) {

      dispatch(onFetchDriverContainer())
    } {
      if (isEmpty(destinations) && isEmpty(vechiles) && !loading && isLoggedIn) {
        dispatch(fetchFavoriteDashboard())
        console.log('router.pathname1', router.pathname.includes('/workplan'))
        dispatch(fetchDefaultData());


      }
    }

  }, [router.pathname]);


  return (
    <div className="App">
      <Routes>
        <Route element={<PrivateRoute isLoggedIn={isLoggedIn} />}>
          <Route path="/roles" element={<Roles />} />
          <Route path="/location" element={<Location />} />
          <Route path="/locationtypes" element={<LocationTypes />} />
          <Route path="/locationtypegroup" element={<LocationTypeGroup />} />
          <Route path="/zonetypes" element={<ZoneTypes />} />
          <Route path="/zonegroups" element={<ZoneGroups />} />
          <Route path="/zones" element={<Zones />} />
          <Route path="/zones/add" element={<Zones />} />
          <Route path="/places" element={<Places />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customertypes" element={<Customertypes />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/vehicleGroups" element={<VehicleGroups />} />
          <Route path="/contracts" element={<Contracts />} />
          <Route path="/bins" element={<Bins />} />
          <Route path="/cities" element={<Cities />} />
          <Route path="/objects" element={<Objects />} />
          <Route path="/object/properties" element={<ObjectsProperties />} />
          <Route path="/object/types" element={<ObjectsTypes />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workplan" element={<Workplan />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/userdetails/:id" element={<UserDetails />} />
          <Route path="/myprofile" element={<Profile />} />
          <Route path="/generalSettings" element={<GeneralSettings />} />
          <Route path="/admin/setup" element={<Setup />} />
          <Route path="/admin/general" element={<General />} />
          <Route path="/admin/sla" element={<SLA />} />
          <Route path="/admin/contract" element={<AdminContract />} />
          <Route pamath="/admin/customFields" element={<CustomFields />} />
          <Route path="/users" element={<Users />} />
          <Route path="/container" element={<Container />} />
          <Route path="/containerGroup" element={<ContainerGroup />} />
          <Route path="/containerType" element={<ContainerType />} />
          <Route path="/driver-login" element={<DriverLogin />} />
          <Route path="/driver-dashboard" element={<DriverDashboard />} />


        </Route>
        <Route element={<PublicRoute isLoggedIn={isLoggedIn} />}>
          <Route index path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

        </Route>
        <Route path="/user/verify/:id" element={<UserVerify />} />
        <Route path="/reset/password/:id" element={<UserVerify />} />
        <Route path="/driver/setPassword/:id" element={<SetPassword />} />
      </Routes>
    </div>
  );
}
