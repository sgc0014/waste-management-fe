import { getRegionLinked } from "@/Redux/Action/regionAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useRegionPlaces = (cities, site, zones, VehicleCustomer,enable=true) => {
  const dispatch = useDispatch();
  const { linkedRegion } = useSelector((state) => state.regionReducer);

  useEffect(() => {
    
    if ((!!zones.length || !!site.length || !!cities.length ) && enable) {
      dispatch(
        getRegionLinked({
          cityIds: cities ? cities.map((d) => d?.id) : [],
          siteIds: site ? site.map((d) => d?.id) : [],
          zoneId: zones ? zones.map((d) => d?.id) : [],
          customerIds: VehicleCustomer ? VehicleCustomer.map((d) => d?.id) : [],
        })
      );
    }
  }, [dispatch, cities, site, zones, VehicleCustomer,enable]);

  return { linkedRegion };
};

export default useRegionPlaces;
