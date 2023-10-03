import { isEmpty } from "lodash";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Route, Routes, useLocation } from "react-router-dom";
import loadable from "@loadable/component";
import {
  fetchDefaultData,
  fetchFavoriteDashboard,
} from "../Redux/Action/filterAction";
import { fetchDefaultData as fetchMapDefaultData } from "../Redux/Action/mapAction";
import { fetchDefaultData as fetchWorkplanDefaultData } from "../Redux/Action/workplanAction";
import { onFetchDriverContainer } from "../Redux/Action/workplanDriverAction";

import Dashboard from "../Pages/Dashboard1.1";

import AdminContract from "../Pages/AdminDashboard/contract";
import CustomFields from "../Pages/AdminDashboard/customfields";
import General from "../Pages/AdminDashboard/general";
import Setup from "../Pages/AdminDashboard/setup";
import SLA from "../Pages/AdminDashboard/sla";
import Bins from "../Pages/Bins";
import Cities from "../Pages/Cities";
import Contracts from "../Pages/Contracts";
import Customers from "../Pages/Customers";
import Customertypes from "../Pages/Customertypes";
import MapDashboard from "../Pages/MapFilter";
import Drivers from "../Pages/Drivers";
import Location from "../Pages/Location";
import LocationTypeGroup from "../Pages/LocationTypeGroup";
import LocationTypes from "../Pages/LocationTypes";
import Login from "../Pages/Login";
import Objects from "../Pages/Objects";
import ObjectsProperties from "../Pages/Objects/ObjectsProperties";
import ObjectsTypes from "../Pages/Objects/ObjectsTypes";
import Places from "../Pages/Places";
import Register from "../Pages/Register";
import Reports from "../Pages/Reports";
import Roles from "../Pages/Roles";
import UserVerify from "../Pages/UserVerify";
import Users from "../Pages/Users";
import GeneralSettings from "../Pages/Users/generalSettings";
import Profile from "../Pages/Users/profile";
import UserDetails from "../Pages/Users/userdetails";
import VehicleGroups from "../Pages/VehicleGroups";
import Vehicles from "../Pages/Vehicles";
import ZoneGroups from "../Pages/ZoneGroups";
import ZoneTypes from "../Pages/ZoneTypes";
import Zones from "../Pages/Zones";
import Sites from "../Pages/Sites";
import SitesTypes from "../Pages/SitesTypes";
import Region from "../Pages/Region";
import RegionTypes from "../Pages/RegionTypes";
import Workplan from "../Pages/Workplan";
import NewWorkplan from "../Pages/newWorkplan";
import InteractiveMap from "../Pages/InteractiveMap";
import Container from "../Pages/Container";
import ContainerGroup from "../Pages/ContainerGroup";
import ContainerType from "../Pages/ContainerType";
import DriverLogin from "../Pages/DriverLogin";
import DriverDashboard from "../Pages/DriverDashboard";
import Notifications from "@/Pages/Notifications";

import SetPassword from "../Pages/Users/SetPassword";

import useSetFilterFromQuery from "../hooks/useSetFilterFromQuery";
import { PrivateRoute } from "./PrivateRoutes";
import { PublicRoute } from "./PublicRoutes";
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
import PreviewWorkplan from "@/Pages/newWorkplan/components/previewWorkplan";

export default function RoutesWrapper() {
  const { isLoggedIn } = useSelector((state) => state.authReducer);
  const dispatch = useDispatch();
  const router = useLocation();

  useSetFilterFromQuery();
  const { vechiles, destinations, loading } = useSelector(
    (state) => state.filterReducer
  );

  const {
    vechiles: mapVechiles,
    destinations: mapDestinations,
    loading: mapLoading,
  } = useSelector((state) => state.mapReducer);

  useEffect(() => {
    if (
      router.pathname.includes("/newWorkplan") || router.pathname.includes("/previewWorkplan")
    ) {
      if (
        isLoggedIn
      ) {
        dispatch(fetchWorkplanDefaultData());
      }
    }
    if (
      router.pathname.includes("/interactivemap")) {

      if (
        isEmpty(mapDestinations) &&
        isEmpty(mapVechiles) &&
        !mapLoading &&
        isLoggedIn
      ) {
        console.log("router.pathname", router.pathname.includes("/workplan"));
        dispatch(fetchMapDefaultData());
        console.log('testing')
      }
    }
    if (router.pathname.includes("/dashboard") || router.pathname.includes("/reports")) {

      if (isEmpty(destinations) && isEmpty(vechiles) && !loading && isLoggedIn) {
        console.log("router.pathname1", router.pathname.includes("/workplan"));
        dispatch(fetchDefaultData());
        dispatch(fetchFavoriteDashboard());
      }
    }
  }, [router.pathname]);

  const language = localStorage.getItem("language") ?? "en";



  return (
    <div className="App" dir={language.includes("he") ? "rtl" : "ltl"}>
      <Routes>
        <Route element={<PrivateRoute isLoggedIn={isLoggedIn} />}>
          <Route path="/roles" element={<Roles />} />
          <Route path="/location" element={<Location />} />
          <Route path="/locationtypes" element={<LocationTypes />} />
          <Route path="/locationtypegroup" element={<LocationTypeGroup />} />
          <Route path="/sites" element={<Sites />} />
          <Route path="/sitestypes" element={<SitesTypes />} />
          <Route path="/region" element={<Region />} />
          <Route path="/regiontypes" element={<RegionTypes />} />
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
          <Route path="/newWorkplan" element={<NewWorkplan />} />
          <Route path="/previewWorkplan/:id" element={<PreviewWorkplan />} />
          <Route path="/interactivemap" element={<InteractiveMap />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/userdetails/:id" element={<UserDetails />} />
          <Route path="/myprofile" element={<Profile />} />
          <Route path="/generalSettings" element={<GeneralSettings />} />

          <Route path="/users" element={<Users />} />
          <Route path="/container" element={<Container />} />
          <Route path="/containerGroup" element={<ContainerGroup />} />
          <Route path="/containerType" element={<ContainerType />} />
          <Route path="/driver-login" element={<DriverLogin />} />
          <Route path="/driver-dashboard" element={<DriverDashboard />} />

          <Route path="/notifications" element={<Notifications />} />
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
