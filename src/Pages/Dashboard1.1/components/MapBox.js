import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { useSelector } from 'react-redux';

const containerStyle = {
  width: '100%',
  height: '400px'
};

const center = {
  lat: 32.0879994,
  lng: 34.7622266
};
const mapData = [
  { "event_id": "event::0139e061-cb63-4078-8e1a-12f949215170", "fileset_id": "fileset::3dc26eca-324e-411e-b332-ea154ef2c993", "plate_id": "345-03-301 dachas", "type": "Waste_Bin_Lift", "gpslat": "32.032793", "gpslng": "34.845308", "city": "unknown", "zone": "unknown", "occurence_time": "2022-10-27 08:25:16", "evidence_time": "2022-10-27 13:19:29", "start_time": "2022-10-27 08:25:12", "end_time": "2022-10-27 08:25:26" }
  , { "event_id": "event::00594fac-e7bc-47fa-a026-b55c8b848456", "fileset_id": "fileset::ca23e3c8-a963-47b9-a725-96e858bb125c", "plate_id": "815-51-401 AI", "type": "Waste_Bin_Lift", "gpslat": "32.024886", "gpslng": "34.78221", "city": "Holon", "zone": "unknown", "pic_url": "https:\/\/objectstorage.us-ashburn-1.oraclecloud.com\/n\/axaofjmnfkwc\/b\/projaix-client-data-qa\/o\/genio\/snapshots\/0099029229\/CH04-220925-095541-13775719.jpg", "occurence_time": "2022-09-25 09:55:39", "evidence_time": "2022-09-25 09:59:01", "start_time": "2022-09-25 09:55:34", "end_time": "2022-09-25 09:55:49" }
  , { "event_id": "event::0020b1e6-2a31-47c6-9081-6a87c2d179cd", "fileset_id": "fileset::bc31d2bb-4f4e-46a1-b8d8-406b1d21010d", "plate_id": "815-51-401 AI", "type": "Waste_Bin_Lift", "gpslat": "31.995608", "gpslng": "34.772375", "city": "Holon", "zone": "unknown", "pic_url": "https:\/\/objectstorage.us-ashburn-1.oraclecloud.com\/n\/axaofjmnfkwc\/b\/projaix-client-data-qa\/o\/genio\/snapshots\/0099029229\/CH04-221021-114427-16135235.jpg", "occurence_time": "2022-10-21 11:44:25", "evidence_time": "2022-10-21 11:46:12", "start_time": "2022-10-21 11:44:20", "end_time": "2022-10-21 11:44:35" }
]
export default function MapBox() {
  const [expanded, setExpanded] = React.useState(false);
  const [zoom, setZoom] = React.useState(6);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyD41J5aqoRdhjqHy40gGuf_Yi6c2ducdyU'
  });
  const { stateMarkers, loading } = useSelector((state) => state.filterReducer);


  const markers = stateMarkers.filter(el => el?.GPSLAT !== 0)
    .map(el => { return { lat: Number(el?.GPSLAT), lng: Number(el?.GPSLNG) } })
  console.log('markers', markers)
  const { selectedCity, selectedZone, selectedVechile, } = useSelector((state) => state.filterReducer);
  const [map, setMap] = React.useState(null);

  const onLoad = React.useCallback(function callback(map) {
    // This is just an example of getting and using the map instance!!! don't just blindly copy!
    // const bounds = new window.google.maps.LatLngBounds();

    // markers.forEach((pos) => {
    //   bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng))
    // })

    // map.fitBounds(bounds);
    // setMap(map);

    // const bounds = new window.google.maps.LatLngBounds(center);
    // map.fitBounds(bounds);
    // console.log('map', map)

    setMap(map);

  }, []);

  React.useEffect(() => {
    if (map) {

      map.panTo(center);
      setZoom(7);
    }
  }, [map]);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };
  const onClickMarker = (e) => {
    console.log('e', e)
  }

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
            City: {selectedCity?.join(', ')}
          </Typography>
        </Grid>
        {/* Vehicle Performance */}
        <Grid item xs={6} md={2}>
          <Typography variant="body2" color="text.secondary">
            Zones: {selectedZone?.join(', ')}
          </Typography>
        </Grid>
        <Grid item xs={6} md={2}>
          <Typography variant="body2" color="text.secondary">
            Vehicles: {selectedVechile?.join(', ')}
          </Typography>
        </Grid>
      </Grid>
      {isLoaded && !loading ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={zoom}
          onLoad={onLoad}
          onUnmount={onUnmount}
        >
          {/* Child components, such as markers, info windows, etc. */}
          {markers && markers?.map(mark => (
            <Marker
              position={
                {
                  lat: mark?.lat,
                  lng: mark?.lng
                }}
              onClick={onClickMarker}
            />
          ))}
        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}
