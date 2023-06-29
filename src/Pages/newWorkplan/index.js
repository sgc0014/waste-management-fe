import LayoutContainer from "../../Containers/WorkplanLayout";
import CompareMap from "./components/CompareMap";

import { Grid } from "@mui/material";
import { useSelector } from "react-redux";
import WorkplanDetails from "./components/WorkplanDetails";
import WorkplanList from "./components/Workplanlist";
import { PerformanceGraph } from "./components/PerformanceGraph";

function Dashboard() {
  const {
    showWorkplanRoute,
    editWorkplan,
    previewWorkplan,
    selectedWorkplan,
    isCompareMode,
  } = useSelector((state) => state.workplanReducer);
  console.log("editWorkplan", editWorkplan);

  return (
    <div>
      <LayoutContainer>
        <Grid container spacing={2}>
          <Grid sx={{ height: "560px", overflow: "scroll" }} xs={7} item>
            <WorkplanList />
          </Grid>
          <Grid sx={{ height: "560px", overflow: "scroll" }} xs={5} item>
            <WorkplanDetails />
          </Grid>
          <Grid sx={{ height: "560px", overflow: "scroll" }} xs={7} item>
            <CompareMap />
          </Grid>
          <Grid sx={{ height: "560px", overflow: "scroll" }} xs={5} item>
            <PerformanceGraph />
          </Grid>
        </Grid>
      </LayoutContainer>
    </div>
  );
}

export default Dashboard;
