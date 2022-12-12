import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

import { GoogleMap, useJsApiLoader } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '400px'
};

const center = {
  lat: -3.745,
  lng: -38.523
};

export default function MapBox() {
  const [expanded, setExpanded] = React.useState(false);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyD41J5aqoRdhjqHy40gGuf_Yi6c2ducdyU'
  });

  const [map, setMap] = React.useState(null);

  const onLoad = React.useCallback(function callback(map) {
    // This is just an example of getting and using the map instance!!! don't just blindly copy!
    const bounds = new window.google.maps.LatLngBounds(center);
    map.fitBounds(bounds);

    setMap(map);
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Card>
      <Grid
        container
        spacing={2}
        sx={{
          padding: '1rem 0'
        }}
      >
        {/* Average */}
        <Grid item xs={6} md={2}>
          <Typography level="h2" fontSize="md" sx={{ mb: 0.5 }}>
            Showing:
          </Typography>
        </Grid>
        {/* Total Vehicle */}
        <Grid item xs={6} md={2}>
          <Typography variant="body2" color="text.secondary">
            City: {}
          </Typography>
        </Grid>
        {/* Vehicle Performance */}
        <Grid item xs={6} md={2}>
          <Typography variant="body2" color="text.secondary">
            Zones: {}
          </Typography>
        </Grid>
        <Grid item xs={6} md={2}>
          <Typography variant="body2" color="text.secondary">
            Vehicles: {}
          </Typography>
        </Grid>
      </Grid>
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={10}
          onLoad={onLoad}
          onUnmount={onUnmount}
        >
          {/* Child components, such as markers, info windows, etc. */}
          <></>
        </GoogleMap>
      ) : (
        <></>
      )}
    </Card>
  );
}
