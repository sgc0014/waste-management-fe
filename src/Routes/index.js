import { isEmpty } from 'lodash'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  fetchFavoriteDashboard
} from '../Redux/Action/filterAction'
import { fetchDefaultData as fetchMapDefaultData } from '../Redux/Action/mapAction'
import { fetchDefaultData as fetchWorkplanDefaultData } from '../Redux/Action/workplanAction'

import 'react-toastify/dist/ReactToastify.css'
import useSetFilterFromQuery from '../hooks/useSetFilterFromQuery'
import { PrivateRoute } from './PrivateRoutes'
import { PublicRoute } from './PublicRoutes'

import '../Css/AdminDashboard.css'
import '../Css/Bins.css'
import '../Css/Cities.css'
import '../Css/Contracts.css'
import '../Css/Customers.css'
import '../Css/Customertypes.css'
import '../Css/Dashboard.css'
import '../Css/Drivers.css'
import '../Css/HomeScreen.css'
import '../Css/LocationTable.css'
import '../Css/LocationTypeGroup.css'
import '../Css/LocationTypes.css'
import '../Css/Login.css'
import '../Css/Mapboxmap.css'
import '../Css/Mapboxviewmap.css'
import '../Css/Objects.css'
import '../Css/PolygonGoogleMap.css'
import '../Css/Roles.css'
import '../Css/UserList.css'
import '../Css/UserVerify.css'
import '../Css/VehicleGroups.css'
import '../Css/Vehicles.css'
import '../Css/ZoneTypes.css'
import '../Css/Zones.css'
import '../Css/ZonesGroups.css'
import '../Css/container.css'
import '../Css/create.css'
import Loader from '@/Containers/LayoutContainer/loader'
import Alerts from '@/Pages/Alerts'
import {
  checkIfTokenExpired,
  getProfileDetails,
  setAsMemberAsync
} from '@/Redux/Action/authAction'
import { Box, Button, Typography } from '@mui/material'
import ContractList from '@/Pages/AdminDashboard/Contract/ListContract'
import { CreateAlert } from '@/Pages/Alerts/components/CreateAlert'

const PreviewWorkplan = React.lazy(() =>
  import('@/Pages/newWorkplan/components/previewWorkplan')
)

const Dashboard = React.lazy(() => import('../Pages/Dashboard1.1'))

const Notifications = React.lazy(() => import('@/Pages/Notifications'))
const Bins = React.lazy(() => import('../Pages/Bins'))
const Cities = React.lazy(() => import('../Pages/Cities'))
const Container = React.lazy(() => import('../Pages/Container'))
const ContainerGroup = React.lazy(() => import('../Pages/ContainerGroup'))
const ContainerType = React.lazy(() => import('../Pages/ContainerType'))
const Contracts = React.lazy(() => import('../Pages/Contracts'))
const Customers = React.lazy(() => import('../Pages/Customers'))
const Customertypes = React.lazy(() => import('../Pages/Customertypes'))
const DriverDashboard = React.lazy(() => import('../Pages/DriverDashboard'))
const DriverLogin = React.lazy(() => import('../Pages/DriverLogin'))
const Drivers = React.lazy(() => import('../Pages/Drivers'))
const InteractiveMap = React.lazy(() => import('../Pages/InteractiveMap'))
const Location = React.lazy(() => import('../Pages/Location'))
const LocationTypeGroup = React.lazy(() => import('../Pages/LocationTypeGroup'))
const LocationTypes = React.lazy(() => import('../Pages/LocationTypes'))
const Login = React.lazy(() => import('../Pages/Login'))
const Objects = React.lazy(() => import('../Pages/Objects'))
const ObjectsProperties = React.lazy(() =>
  import('../Pages/Objects/ObjectsProperties')
)
const ObjectsTypes = React.lazy(() => import('../Pages/Objects/ObjectsTypes'))
const Places = React.lazy(() => import('../Pages/Places'))
const Region = React.lazy(() => import('../Pages/Region'))
const RegionTypes = React.lazy(() => import('../Pages/RegionTypes'))
const Register = React.lazy(() => import('../Pages/Register'))
const Reports = React.lazy(() => import('../Pages/Reports'))
const Roles = React.lazy(() => import('../Pages/Roles'))
const Sites = React.lazy(() => import('../Pages/Sites'))
const SitesTypes = React.lazy(() => import('../Pages/SitesTypes'))
const UserVerify = React.lazy(() => import('../Pages/UserVerify'))
const Users = React.lazy(() => import('../Pages/Users'))
const GeneralSettings = React.lazy(() =>
  import('../Pages/Users/generalSettings')
)
const Profile = React.lazy(() => import('../Pages/Users/profile'))
const UserDetails = React.lazy(() => import('../Pages/Users/userdetails'))
const VehicleGroups = React.lazy(() => import('../Pages/VehicleGroups'))
const Vehicles = React.lazy(() => import('../Pages/Vehicles'))
const VehiclesTypes = React.lazy(() => import('../Pages/VehicleTypes'))
const ZoneGroups = React.lazy(() => import('../Pages/ZoneGroups'))
const ZoneTypes = React.lazy(() => import('../Pages/ZoneTypes'))
const Zones = React.lazy(() => import('../Pages/Zones'))
const NewWorkplan = React.lazy(() => import('../Pages/newWorkplan'))

const SetPassword = React.lazy(() => import('../Pages/Users/SetPassword'))

const AdminDash = React.lazy(() => import('@/Pages/AdminDashboard/setup'));
const AdminGeneral = React.lazy(() => import('@/Pages/AdminDashboard/general'));
const AdminContract = React.lazy(() => import('@/Pages/AdminDashboard/Contract/AddContract'));


export default function RoutesWrapper() {
  const { isLoggedIn } = useSelector((state) => state.authReducer);
  const dispatch = useDispatch();
  const router = useLocation();
    const navigate = useNavigate()

  useSetFilterFromQuery()
  const { vechiles, destinations, loading } = useSelector(
    state => state.filterReducer
  )
  const { AuthData, userProfile, successUpdateProfile } = useSelector(
    state => state.authReducer
  )

  const { user_id, country } = AuthData || {}

  const {
    vechiles: mapVechiles,
    destinations: mapDestinations,
    loading: mapLoading
  } = useSelector(state => state.mapReducer)

  // useEffect(() => {
  //   dispatch(checkIfTokenExpired(user_id))
  // }, [user_id])

  useEffect(() => {
    if (
      router.pathname.includes('/newWorkplan') ||
      router.pathname.includes('/previewWorkplan')
    ) {
      if (isLoggedIn) {
        dispatch(fetchWorkplanDefaultData())
      }
    }
    if (router.pathname.includes('/interactivemap')) {
      if (
        isEmpty(mapDestinations) &&
        isEmpty(mapVechiles) &&
        !mapLoading &&
        isLoggedIn
      ) {
        console.log('router.pathname', router.pathname.includes('/workplan'))
        dispatch(fetchMapDefaultData())
        console.log('testing')
      }
    }
    if (
      router.pathname.includes('/dashboard') ||
      router.pathname.includes('/reports')
    ) {
      if (
        isEmpty(destinations) &&
        isEmpty(vechiles) &&
        !loading &&
        isLoggedIn
      ) {
        console.log('router.pathname1', router.pathname.includes('/workplan'))
        dispatch(fetchFavoriteDashboard())
      }
    }
  }, [router.pathname])

  useEffect(() => {
    dispatch(getProfileDetails(user_id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const language = localStorage.getItem('language') ?? 'en'
  const showConfiguration = localStorage.getItem("can_acces_config") === "true";
  const { showSidebar = false } = useSelector((state) => state.uiReducer);
  return (
    <div className='App' dir={language.includes('he') ? 'rtl' : 'ltl'}>
        {userProfile?.view_by_customer_id && (
              <Box
                padding={"7px 25px"}
                borderRadius={"7px"}
                color="white"
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-between"}
                sx={{ background: "#5068E8" }}
                m={"10px auto"} 
                position={'fixed'}
                zIndex={99999}
                width={'34%'}
                bottom={'1px'}
                right={'4px'}
              >
                <Typography fontSize={"15px"} color="white">
                  You are viewing this page as Member
                </Typography>
                <Button
                  onClick={() => {
    dispatch(setAsMemberAsync(null,'Administrator',navigate,()=>{
      window.location.reload()
    }));

                  }}
                  style={{ height: "27px", borderRadius: "20px" }}
                  color="inherit"
                  variant={"outlined"}
                >
                  <Typography
                    fontSize={"13px"}
                    textTransform={"capitalize"}
                    color="white"
                  >
                    View as Admin
                  </Typography>
                </Button>
              </Box>
          )}

      <Routes>
    
        <Route
          element={
            <React.Suspense fallback={<Loader />}>
              <PrivateRoute isLoggedIn={isLoggedIn} />
            </React.Suspense>
          }
        >
          <Route path='/roles' element={<Roles />} />
          <Route path='/location' element={<Location />} />
          <Route path='/locationtypes' element={<LocationTypes />} />
          <Route path='/locationtypegroup' element={<LocationTypeGroup />} />
          <Route path='/sites' element={<Sites />} />
          <Route path='/sitestypes' element={<SitesTypes />} />
          <Route path='/region' element={<Region />} />
          <Route path='/regiontypes' element={<RegionTypes />} />
          <Route path='/zonetypes' element={<ZoneTypes />} />
          <Route path='/zonegroups' element={<ZoneGroups />} />
          <Route path='/zones' element={<Zones />} />
          <Route path='/zones/add' element={<Zones />} />
          <Route path='/places' element={<Places />} />
          <Route path='/customers' element={<Customers />} />
          <Route path='/customertypes' element={<Customertypes />} />
          <Route path='/vehicles' element={<Vehicles />} />
          <Route path='/vehiclesTypes' element={<VehiclesTypes />} />
          <Route path='/vehicleGroups' element={<VehicleGroups />} />
          <Route path='/contracts' element={<Contracts />} />
          <Route path='/bins' element={<Bins />} />
          <Route path='/cities' element={<Cities />} />
          <Route path='/objects' element={<Objects />} />
          <Route path='/object/properties' element={<ObjectsProperties />} />
          <Route path='/object/types' element={<ObjectsTypes />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/newWorkplan' element={<NewWorkplan />} />
          <Route path='/previewWorkplan/:id' element={<PreviewWorkplan />} />
          <Route path='/interactivemap' element={<InteractiveMap />} />
          <Route path='/reports' element={<Reports />} />
          <Route path='/drivers' element={<Drivers />} />
          <Route path='/userdetails/:id' element={<UserDetails />} />
          <Route path='/myprofile' element={<Profile />} />
          <Route path='/generalSettings' element={<GeneralSettings />} />

          <Route path='/users' element={<Users />} />
          <Route path='/container' element={<Container />} />
          <Route path='/containerGroup' element={<ContainerGroup />} />
          <Route path='/containerType' element={<ContainerType />} />
          <Route path='/driver-login' element={<DriverLogin />} />
          <Route path='/driver-dashboard' element={<DriverDashboard />} />

          <Route path="/alerts" element={<Alerts />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/admin/setup" element={<AdminDash />} />
          <Route path="/admin/general" element={<AdminGeneral />} />
          <Route path="/admin/contract/add" element={<AdminContract />} />
          <Route path="/admin/contract/list" element={<ContractList />} />
          <Route path='/alerts' element={<Alerts />} />
          <Route path='/alerts/add' element={<CreateAlert />} />
          <Route path='/alerts/add/:id' element={<CreateAlert />} />
          <Route path='/notifications' element={<Notifications />} />
        </Route>
        <Route
          element={
            <React.Suspense fallback={<Loader />}>
              <PublicRoute isLoggedIn={isLoggedIn} />
            </React.Suspense>
          }
        >
          <Route index path='/' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
        </Route>
        <Route path='/user/verify/:id' element={<UserVerify />} />
        <Route path='/reset/password/:id' element={<UserVerify />} />
        <Route path='/driver/setPassword/:id' element={<SetPassword />} />
      </Routes>

    </div>
  )
}
