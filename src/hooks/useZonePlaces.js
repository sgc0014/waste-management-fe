import { getLinkedZone } from "@/Redux/Action/zoneAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useZonePlaces = (cities, site, region, VehicleCustomer,enable=true) => {
  const dispatch = useDispatch();
  const { linkedZone } = useSelector((state) => state.zoneReducer);

  useEffect(() => {
    if ((!!site.length || !!region.length || !!cities.length)  && enable){

    dispatch(
      getLinkedZone({
        cityIds: cities ? cities.map((d) => d?.id) : [],
        regionIds: region ? region.map((d) => d?.id) : [],
        siteIds: site ? site.map((d) => d?.id) : [],
        customerIds: VehicleCustomer ? VehicleCustomer.map((d) => d?.id) : [],
      })
    );
    }
  }, [dispatch, cities, site, region, VehicleCustomer,enable]);

  return { linkedZone };
};

export default useZonePlaces;
