import { getCityLinked } from "@/Redux/Action/cityAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const useCityList = (zones, site, region, VehicleCustomer) => {
  const dispatch = useDispatch();
  const { linkedCity } = useSelector((state) => state.cityReducer);

  useEffect(() => {

    if (!!zones.length || !!site.length || !!region.length){ dispatch(
        getCityLinked({
          zoneIds: zones ? zones.map((d) => d?.id) : [],
          siteIds: site ? site.map((d) => d?.id) : [],
          regionIds: region ? region.map((d) => d?.id) : [],
          customerIds: VehicleCustomer ? VehicleCustomer.map((d) => d?.id) : [],
        })
      );}
  }, [dispatch,zones, site, region, VehicleCustomer]);

  return { linkedCity };
};

export default useCityList;
