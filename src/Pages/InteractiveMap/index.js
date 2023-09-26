import { useEffect } from "react";
import LayoutContainer from "../../Containers/InteractiveMapLayout";
import Mapbox from "../MapFilter/components/Mapbox1.1";

import { useDispatch, useSelector } from "react-redux";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";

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
      selectedWorkplanCountainers: []
    }))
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
