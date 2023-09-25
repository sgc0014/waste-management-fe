import {
  Grid
} from "@mui/material";
import LayoutContainer from "../../Containers/NewWorkplanLayout";
import CompareMap from "./components/CompareMap";
import { PerformanceGraph } from "./components/PerformanceGraph";
import WorkplanDetails from "./components/WorkplanDetails";
import WorkplanList from "./components/Workplanlist";
import PreviewWorkplan from "./components/previewWorkplan";
import { useSelector } from "react-redux";



function Dashboard() {
  const {
    previewMode,
    editWorkplan
  } = useSelector((state) => state.workplanReducer);
  return (
    <div>
      <LayoutContainer>
        {
          previewMode && editWorkplan ?

            <PreviewWorkplan />
            :
            <Grid container spacing={2}>
              <Grid xs={7} item>
                <WorkplanList />
              </Grid>
              <Grid xs={5} item>
                <WorkplanDetails />
              </Grid>
              <Grid sx={{}} xs={7} item>
                <CompareMap />
              </Grid>
              <Grid sx={{}} xs={5} item>
                <PerformanceGraph />
              </Grid>
            </Grid>}

      </LayoutContainer>
    </div>
  );
}

export default Dashboard;
