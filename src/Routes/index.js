import React, { useEffect } from 'react';
import { Routes, Route, useSearchParams, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import Location from '../Pages/Location';
import Drivers from '../Pages/Drivers';
import Places from '../Pages/Places';
import Customers from '../Pages/Customers';
import Customertypes from '../Pages/Customertypes';
import Vehicles from '../Pages/Vehicles';
import VehicleGroups from '../Pages/VehicleGroups';
import Contracts from '../Pages/Contracts';
import Bins from '../Pages/Bins';
import Cities from '../Pages/Cities';
import AddZone from '../Pages/Zones/create';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import UserVerify from '../Pages/UserVerify';
import LocationTypes from '../Pages/LocationTypes';
import LocationTypeGroup from '../Pages/LocationTypeGroup';
import ZoneTypes from '../Pages/ZoneTypes';
import ZoneGroups from '../Pages/ZoneGroups';
import Objects from '../Pages/Objects';
import ObjectsProperties from '../Pages/Objects/ObjectsProperties';
import ObjectsTypes from '../Pages/Objects/ObjectsTypes';
import Roles from '../Pages/Roles';
import UserDetails from '../Pages/Users/userdetails';
import GeneralSettings from '../Pages/Users/generalSettings';
import Profile from '../Pages/Users/profile';
import Setup from '../Pages/AdminDashboard/setup';
import General from '../Pages/AdminDashboard/general';
import SLA from '../Pages/AdminDashboard/sla';
import AdminContract from '../Pages/AdminDashboard/contract';
import CustomFields from '../Pages/AdminDashboard/customfields';
import Dashboard from '../Pages/Dashboard1.1';
import Reports from '../Pages/Reports';
import Users from '../Pages/Users';

import { PrivateRoute } from './PrivateRoutes';
import { PublicRoute } from './PublicRoutes';
import { fetchDefaultData, filterReport, filterStart, setAllFilter } from '../Redux/Action/filterAction';
import { fetchUserSession } from '../Redux/Action/authAction';
import { isEmpty } from 'lodash';

export default function RoutesWrapper() {
  const { isLoggedIn, userFilterData, loading } = useSelector((state) => state.authReducer);
  const dispatch = useDispatch();
  const router = useLocation()
  const {
    vechiles
  } = useSelector((state) => state.filterReducer);

  let [searchParams, setSearchParams] = useSearchParams();


  useEffect(() => {
    if (vechiles.length) {
      const getDataFromQuery = (name) => {
        const data = searchParams.get(name)
        if (data) {

          return data.split(',')
        }
        return null
      }
      const queryParams = ({
        selectedZone: getDataFromQuery('selectedZone'),
        selectedCity: getDataFromQuery('selectedCity'),
        selectedVechile: getDataFromQuery('selectedVechile'),
        selectedMeasures: getDataFromQuery('selectedMeasures'),
        selectBinPositionOptions: getDataFromQuery('selectBinPositionOptions'),
        selectBinColorOptions: getDataFromQuery('selectBinColorOptions'),
        selectedCapacityOptions: getDataFromQuery('selectedCapacityOptions'),
      })
      let filteredNullValues = Object.fromEntries(
        Object.entries(queryParams).filter(([_, v]) => v != null)
      );

      dispatch(setAllFilter(filteredNullValues))
      if (router.pathname.includes('dashboard')) {
        if (vechiles.length) {
          dispatch(filterStart());
        }
      } else if (router.pathname.includes('reports')) {
        if (vechiles.length) {
          dispatch(filterReport());
        }
      }
    }
  }, [vechiles, router.pathname]);

  useEffect(() => {
    if (!isEmpty(userFilterData) && isLoggedIn && !loading) {
      dispatch(fetchDefaultData());
    }
  }, [userFilterData, isLoggedIn]);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchUserSession())
    }
  }, [isLoggedIn]);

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
          <Route path="/zones" element={<AddZone />} />
          <Route path="/zones/add" element={<AddZone />} />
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
          <Route path="/reports" element={<Reports />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/userdetails/:id" element={<UserDetails />} />
          <Route path="/myprofile" element={<Profile />} />
          <Route path="/generalSettings" element={<GeneralSettings />} />
          <Route path="/admin/setup" element={<Setup />} />
          <Route path="/admin/general" element={<General />} />
          <Route path="/admin/sla" element={<SLA />} />
          <Route path="/admin/contract" element={<AdminContract />} />
          <Route path="/admin/customFields" element={<CustomFields />} />
          <Route path="/users" element={<Users />} />
        </Route>
        <Route element={<PublicRoute isLoggedIn={isLoggedIn} />}>
          <Route index path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Route>
        <Route path="/user/verify/:id" element={<UserVerify />} />
        <Route path="/reset/password/:id" element={<UserVerify />} />
      </Routes>
    </div>
  );
}
