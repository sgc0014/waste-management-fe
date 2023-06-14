import { Box, Typography } from "@mui/material";
import alertWhiteSvg from "./../../../assets/images/alertWhiteSvg.svg";

export const NotificationCard = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="col-8">
          <h6 style={{ fontSize: "15px" }}>Notifications</h6>
          <p style={{ fontSize: "11px" }}>23 Alerts</p>
        </div>
        <div className="col-4">
            <img src={alertWhiteSvg} alt="alert"/>
        </div>
      </div>

    </div>
  );
};
