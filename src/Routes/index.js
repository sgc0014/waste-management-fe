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

export default function Routes() {
  const isLoggedIn = localStorage.getItem("token");
  // console.log("isLoggedIn ==> ", isLoggedIn);
  return (
    <div className="App">
      <Switch>
        <Route
          path="/userdetail/:id"
          render={() => (isLoggedIn ? <UserDetails /> : <Redirect to="/" />)}
        />
        <Route
          path="/users"
          render={() => (isLoggedIn ? <Users /> : <Redirect to="/" />)}
        />
        <Route path="/roles" component={Roles} />
        <Route path="/location" component={Location} />
        <Route path="/locationtypes" component={LocationTypes} />
        <Route path="/locationtypegroup" component={LocationTypeGroup} />
        <Route path="/zonetypes" component={ZoneTypes} />
        <Route path="/zonegroups" component={ZoneGroups} />
        <Route path="/zones" component={AddZone} />
        <Route path="/zones/add" component={AddZone} />
        <Route path="/places" component={Places} />
        <Route path="/customers" component={Customers} />
        <Route path="/customertypes" component={Customertypes} />
        <Route path="/vehicles" component={Vehicles} />
        <Route path="/vehicleGroups" component={VehicleGroups} />
        <Route path="/contracts" component={Contracts} />
        <Route path="/bins" component={Bins} />
        <Route path="/cities" component={Cities} />
        <Route path="/objects" component={Objects} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/register" component={Register} />
        <Route path="/login" component={Login} />
        <Route path="/" exact component={Login} />
      </Switch>
    </div>
  );
}
