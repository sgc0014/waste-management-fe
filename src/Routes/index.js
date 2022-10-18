import React from "react";
import { Switch, BrowserRouter, Route, Redirect } from "react-router-dom";
import Homescreen from "../Components/HomeScreen";
import Zones from "../Pages/Zones";
import Location from "../Pages/Location";
import Places from "../Pages/Places";
import Customers from "../Pages/Customers";
import Customertypes from "../Pages/Customertypes";
import Vehicles from "../Pages/Vehicles";
import VehicleGroups from "../Pages/VehicleGroups";
import Contracts from "../Pages/Contracts";
import Bins from "../Pages/Bins";
import Cities from "../Pages/Cities";
import AddZone from "../Pages/Zones/create";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import LocationTypes from "../Pages/LocationTypes";
import LocationTypeGroup from "../Pages/LocationTypeGroup";
import ZoneTypes from "../Pages/ZoneTypes";
import ZoneGroups from "../Pages/ZoneGroups";
import Objects from "../Pages/Objects";
import Users from "../Pages/Users";
import UserDetails from "../Pages/Users/profile";
import Roles from "../Pages/Roles";
import Dashboard from "../Pages/Dashboard";
import { useDispatch, useSelector } from "react-redux";
import ProtectedRoute from "./ProtectedRoute";

export default function Routes() {
  const isLoggedIn = localStorage.getItem("token");
  // console.log("isLoggedIn ==> ", isLoggedIn);
  return (
    <div className="App">
      <Switch>
        <ProtectedRoute path="/userdetail/:id" component={UserDetails} />
        <ProtectedRoute path="/users" component={Users} />
        <ProtectedRoute path="/roles" component={Roles} />
        <ProtectedRoute path="/location" component={Location} />
        <ProtectedRoute path="/locationtypes" component={LocationTypes} />
        <ProtectedRoute
          path="/locationtypegroup"
          component={LocationTypeGroup}
        />
        <ProtectedRoute path="/zonetypes" component={ZoneTypes} />
        <ProtectedRoute path="/zonegroups" component={ZoneGroups} />
        <ProtectedRoute path="/zones" component={AddZone} />
        <ProtectedRoute path="/zones/add" component={AddZone} />
        <ProtectedRoute path="/places" component={Places} />
        <ProtectedRoute path="/customers" component={Customers} />
        <ProtectedRoute path="/customertypes" component={Customertypes} />
        <ProtectedRoute path="/vehicles" component={Vehicles} />
        <ProtectedRoute path="/vehicleGroups" component={VehicleGroups} />
        <ProtectedRoute path="/contracts" component={Contracts} />
        <ProtectedRoute path="/bins" component={Bins} />
        <ProtectedRoute path="/cities" component={Cities} />
        <ProtectedRoute path="/objects" component={Objects} />
        <ProtectedRoute path="/dashboard" component={Dashboard} />
        <Route path="/register" component={Register} />
        <Route path="/login" component={Login} />
        <Route path="/" exact component={Login} />
      </Switch>
    </div>
  );
}
