import { useEffect } from "react";
import LayoutContainer from "../../Containers/InteractiveMapLayout";
import Mapbox from "../MapFilter/components/Mapbox1.1";

import { useDispatch, useSelector } from "react-redux";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import { getAllSitesWithLimitedData } from "@/Redux/Action/siteAction";
import { getAllRegionWithLimitedData } from "@/Redux/Action/regionAction";
import { getAllCitiesWithLimitedData } from "@/Redux/Action/cityAction";
import { getAllZonesWithLimitedData } from "@/Redux/Action/zoneAction";
import { getAllContainer, getContainerTypeLimited } from "@/API/Container/ContainerType";
import { ALL_CONTAINER_TYPE } from "@/Redux/Action/types";

function Dashboard() {
  const dispatch = useDispatch()
  const {
    editWorkplan,
    isCompareMode,
  } = useSelector((state) => state.workplanReducer);
  console.log("editWorkplan", editWorkplan);

  const { containers, searchValue, searchMode, loading } = useSelector(
    (state) => state.mapReducer
  );

  useEffect(() => {
    dispatch(setWorkplanAllFilter({
      selectedWorkplan: null,
      selectedWorkplanCountainers: [],
      plannedContainerCount:0
    }))
  }, [])

  useEffect(() => {
    dispatch(getAllSitesWithLimitedData());
    dispatch(getAllRegionWithLimitedData());
    dispatch(getAllCitiesWithLimitedData());
    dispatch(getAllZonesWithLimitedData());
    dispatch(getAllZonesWithLimitedData());
    getContainerTypeLimited()
        .then((response) => {
          dispatch({
            type: ALL_CONTAINER_TYPE,
            payload: response?.data,
          });
        })
        .catch((error) => {
        });
  }, [])
  


  return (
    <div>
      <LayoutContainer>
        <Mapbox />
      </LayoutContainer>
    </div>
  );
}

export default Dashboard;
