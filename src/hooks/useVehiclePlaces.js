import { getLinkedVehicle } from "@/Redux/Action/fleetAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useVehiclePlaces = (cities,zones, site, region, VehicleCustomer,enable=true) => {
  const dispatch = useDispatch();
  const { linkedVehicle } = useSelector((state) => state.fleetReducer);

  useEffect(() => {

    if ((!!cities.length || !!zones.length || !!site.length || !!region.length)  && enable){ dispatch(
        getLinkedVehicle({
          cityIds: cities ? cities.map((d) => d?.id) : [],
          zoneIds: zones ? zones.map((d) => d?.id) : [],
          siteIds: site ? site.map((d) => d?.id) : [],
          regionIds: region ? region.map((d) => d?.id) : [],
          customerIds: VehicleCustomer ? VehicleCustomer.map((d) => d?.id) : [],
        })
      );}
  }, [dispatch,zones, site, region, VehicleCustomer,cities,enable]);

  return { linkedVehicle };
};

export default useVehiclePlaces;
