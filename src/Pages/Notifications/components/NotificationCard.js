import { Box, Divider, Typography } from "@mui/material";
import alertWhiteSvg from "./../../../assets/images/alertWhiteSvg.svg";
import bellActiveSvg from "./../../../assets/images/bellActiveSvg.svg";
import bellInactiveSvg from "./../../../assets/images/bellInactiveSvg.svg";
import readSvg from "./../../../assets/images/readSvg.svg";
import unReadSvg from "./../../../assets/images/unReadSvg.svg";
import notificationIactiveSvg from "./../../../assets/images/notificationInactiveSvg.svg";
import Button from "react-bootstrap/Button";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { ClickAwayListener } from "@mui/material";

export const NotificationCard = ({ onHide }) => {
  return (
    <ClickAwayListener onClickAway={onHide}>
      <div
        className="container"
        style={{
          borderRadius: "10px",
          backgroundColor: "#fff",
          marginLeft: "1rem",
        }}
      >
        <Box
          className="row"
          sx={{
            backgroundColor: "#7239EA",
            borderRadius: "5px 5px 0  0",
            padding: "1rem .5rem",
          }}
        >
          <div className="col-10">
            <Typography
              variant="h5"
              color="initial"
              sx={{ fontSize: "15px", color: "#fff" }}
            >
              {" "}
              Notifications
            </Typography>

            <Typography
              variant="body1"
              color="initial"
              sx={{ fontSize: "11px", color: "#fff" }}
            >
              23 Alerts
            </Typography>
          </div>
          <div className="col-2">
            <img
              src={alertWhiteSvg}
              alt="alert"
              style={{ width: "29px", height: "26px" }}
            />
          </div>
        </Box>
        <Box
          sx={{
            textAlign: "right",
            fontSize: "9px",
            padding: ".5rem 0",
            width: "100%",
            cursor: "pointer",
            lineHeight: "21px",
            color: "#717171",
          }}
        >
          {" "}
          Mark all as read
        </Box>
        <Box>
          <div className="container">
            <Box
              className="row"
              sx={{ padding: ".5rem 0", alignItems: "center" }}
            >
              <div className="col-2">
                <img src={bellInactiveSvg} alt="bell" />
              </div>
              <div className="col-7">
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <Typography variant="body1" color="initial" fontSize={"14px"}>
                    3454-234323
                  </Typography>
                  <img src={unReadSvg} alt="message" />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: ".4rem 0",
                  }}
                >
                  <img src={notificationIactiveSvg} alt="notification" />
                  <Typography
                    variant="body1"
                    color="initial"
                    sx={{ fontSize: "12px", lineHeight: "21px" }}
                  >
                    Offline
                  </Typography>
                </Box>
                <div>
                  <Typography
                    variant="body1"
                    color="initial"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      fontSize: "9px",
                    }}
                  >
                    User 1{" "}
                    <span
                      style={{
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        backgroundColor: "#7E8299",
                        marginLeft: "5px",
                        marginRight: "5px",
                        display: "inline-block",
                      }}
                    ></span>{" "}
                    3 mins ago{" "}
                  </Typography>
                </div>
              </div>
              <div className="col-3">
                {" "}
                <button
                  style={{
                    outline: "none",
                    border: "1px solid orange",
                    paddding: 0,
                    margin: 0,
                    color: "orange",
                    borderRadius: "10px",
                    fontSize: "8px",
                    backgroundColor: "transparent",
                    width: "60px",
                  }}
                >
                  Low
                </button>
              </div>
            </Box>
          </div>
        </Box>
        <Divider />
        <Box>
          <div className="container">
            <Box
              className="row"
              sx={{ padding: "1rem 0", alignItems: "center" }}
            >
              <div className="col-2">
                <img src={bellActiveSvg} alt="bell" />
              </div>
              <div className="col-7">
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <Typography variant="body1" color="initial" fontSize={"14px"}>
                    3454-234323
                  </Typography>
                  <img src={readSvg} alt="message" />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: ".2rem 0",
                  }}
                >
                  <img src={notificationIactiveSvg} alt="notification" />
                  <Typography
                    variant="body1"
                    color="initial"
                    sx={{ fontSize: "12px", lineHeight: "21px" }}
                  >
                    Offline
                  </Typography>
                </Box>
                <div>
                  <Typography
                    variant="body1"
                    color="initial"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      fontSize: "9px",
                    }}
                  >
                    User 1{" "}
                    <span
                      style={{
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        backgroundColor: "#7E8299",
                        marginLeft: "5px",
                        marginRight: "5px",
                        display: "inline-block",
                      }}
                    ></span>{" "}
                    3 mins ago{" "}
                  </Typography>
                </div>
              </div>
              <div className="col-3">
                {" "}
                <button
                  style={{
                    outline: "none",
                    border: "1px solid red",
                    paddding: 0,
                    margin: 0,
                    color: "red",
                    borderRadius: "10px",
                    fontSize: "8px",
                    backgroundColor: "transparent",
                    width: "60px",
                  }}
                >
                  High
                </button>
              </div>
            </Box>
          </div>
        </Box>
        <Divider />
        <Box>
          <Typography
            variant="body2"
            color="initial"
            sx={{
              textAlign: "center",
              padding: ".5rem",
              fontSize: "9px",
              lineHeight: "21px",
              cursor: "pointer",
            }}
          >
            {" "}
            View All <ChevronRightIcon />{" "}
          </Typography>
        </Box>
      </div>
    </ClickAwayListener>
  );
};
