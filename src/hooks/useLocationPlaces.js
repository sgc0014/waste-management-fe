import { getCityLinked } from "@/Redux/Action/cityAction";
import { getLocationLinked } from "@/Redux/Action/locationAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useLocationPlaces = (cities,zones, site, region, VehicleCustomer,enable=true) => {
  const dispatch = useDispatch();
  const { linkedLocation } = useSelector((state) => state.locationReducer);

  useEffect(() => {
    if ((!!cities.length || !!zones.length || !!site.length || !!region.length) && enable){
      dispatch(getLocationLinked({
        cityIds: cities ? cities.map((d) => d?.id) : [],
        zoneIds: zones ? zones.map((d) => d?.id) : [],
        siteIds: site ? site.map((d) => d?.id) : [],
        regionIds: region ? region.map((d) => d?.id) : [],
        customerIds: VehicleCustomer ? VehicleCustomer.map((d) => d?.id) : [],
      }))
    }
     
  }, [dispatch,cities,zones, site, region, VehicleCustomer,enable]);

  return { linkedLocation };
};

export default useLocationPlaces;
