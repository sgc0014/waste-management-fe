import {
  Grid
} from "@mui/material";
import LayoutContainer from "../../Containers/NewWorkplanLayout";
import CompareMap from "./components/CompareMap";
import { PerformanceGraph } from "./components/PerformanceGraph";
import WorkplanDetails from "./components/WorkplanDetails";
import WorkplanList from "./components/Workplanlist";
import PreviewWorkplan from "./components/previewWorkplan";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";



function Dashboard() {
  const {
    previewMode,
    editWorkplan
  } = useSelector((state) => state.workplanReducer);
  const dispatch = useDispatch()
  useEffect(() => {

    dispatch(
      setWorkplanAllFilter({
        previewMode: false,
      })
    );


  }, []);

  return (
    <div>
      <LayoutContainer>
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
        </Grid>

      </LayoutContainer>
    </div>
  );
}

export default Dashboard;
