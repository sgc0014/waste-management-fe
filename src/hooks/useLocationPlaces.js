import { getCityLinked } from "@/Redux/Action/cityAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useLocationPlaces = (cities,zones, site, region, VehicleCustomer) => {
  const dispatch = useDispatch();
  const { linkedCity } = useSelector((state) => state.cityReducer);

  useEffect(() => {
    if (!!cities.length || !!zones.length || !!site.length || !!region.length){}
     
  }, [dispatch,cities,zones, site, region, VehicleCustomer]);

  return { linkedCity };
};

export default useLocationPlaces;
