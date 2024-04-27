import { getSiteLinked } from "@/Redux/Action/siteAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useSitePlaces = (cities, region, zones, VehicleCustomer,enable=true) => {
  const dispatch = useDispatch();
  const { linkedSite } = useSelector((state) => state.siteReducer);

  useEffect(() => {
    if ((!!zones.length || !!region.length || !!cities.length)  && enable){

    dispatch(
      getSiteLinked({
        cityIds: cities ? cities.map((d) => d?.id) : [],
        regionIds: region ? region.map((d) => d?.id) : [],
        zoneId: zones ? zones.map((d) => d?.id) : [],
        customerIds: VehicleCustomer ? VehicleCustomer.map((d) => d?.id) : [],
      })
    );
    }
  }, [dispatch, cities, region, zones, VehicleCustomer,enable]);

  return { linkedSite };
};

export default useSitePlaces;
