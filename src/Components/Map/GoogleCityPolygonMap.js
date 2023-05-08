import React, { useEffect } from "react";
// import Map from "./Map";
let map;
let sub_area;
let coordinates = [];
let color = [
  "#FF0000",
  "#4286f4",
  "#ffff00",
  "#ff00b2",
  "#bb00ff",
  "#00ffff",
  "#26ff00",
  "#00ff87",
];

const GoogleCityPolygonMap = (props) => {
  const {
    address,
    coords,
    handleCordinateVal = () => { },
    geofenceRadius,
  } = props;
  // const [selectedOptions, setselectedOptions] = useState([]);
  // const [options, setoptions] = useState([]);
  // const [data, setData] = useState({});
  let bounds = new window.google.maps.LatLngBounds();

  // const [coordinates, setcoordinates] = useState([]);

  useEffect(() => {
    initMap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    initMap();
    renderToMaps(props.option);
    renderMarkerToMap(coords);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.option, address, coords, geofenceRadius]);

  // useEffect(() => {
  //   if (props?.polygonCoordinate) {
  //     setcoordinates([...props.polygonCoordinate]);
  //   }
  // }, [props.polygonCoordinate]);

  const initMap = () => {
    var divid = "cityPolygonmap";
    if (props?.id) {
      divid += props.id;
    }
    map = new window.google.maps.Map(document.getElementById(divid), {
      // name: address,
      center: {
        lat: coords?.lat ? coords?.lat : 31.046051,
        lng: coords?.lng ? coords?.lng : 34.851612,
      },
      zoom: 10,
      // maxZoom: 10,
      scrollwheel: false,
      streetViewControl: false,
      mapTypeControl: false,
      mapTypeId: "roadmap",
    });
    if (props?.type === 'view') {
      map.setOptions({
        disableDefaultUI: true,
        zoomControl: false
      });
    }
    else {
      map.setOptions({
        zoomControl: true
      });
    }
  };

  const renderCoordinate = (paths, type = 'single') => {
    coordinates = [];
    let position = 0;
    paths?.map((location) => {
      if (location?.length > 0) {
        if (position % 10 === 0) {
          coordinates.push({ lat: location[1], lng: location[0] });
          bounds.extend({ lat: location[1], lng: location[0] });
        }
        position++;
      }
      return true;
    });
  };

  const renderToMaps = (option) => {
    // selectedOptions.forEach((option) => {
    if (option?.geojson) {

      if (option.geojson.type === "MultiPolygon") {
        console.log()
        renderCoordinate(option.geojson.coordinates.flat().flat());
        let allCoordinates = option?.geojson?.coordinates.flat()
        let collection = []
        let multiCoord = []
        collection = allCoordinates.map(polygon => (
          polygon.map(ring => ({
            lat: ring[1],
            lng: ring[0],
          }))
        ))
        collection.map(polygon => multiCoord.push(polygon))
        handleCordinateVal(collection.flat());
        collection.map(polygon => {
          sub_area = new window.google.maps.Polygon({
            paths: polygon,
            strokeColor: color[1],
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: color[1],
            fillOpacity: 0.35,
            editable: false,
          })
          sub_area.setMap(map)
          return

        })

        map.setOptions({
          // maxZoom: 10,
          // zoomControlOptions: {
          //   position: window.google.maps.ControlPosition.RIGHT_CENTER,
          // },
        });
        // const latitude = coords?.lat ? coords?.lat : -6.226996;
        // const longitude = coords?.lng ? coords?.lng : 106.819894;
        // var center = new window.google.maps.LatLng(latitude, longitude);
        // bounds.extend(center);
        map.fitBounds(bounds);
        // map.setCenter(center);

        coordinates = [];

      } else if (option.geojson.type === "Polygon") {
        renderCoordinate(option.geojson.coordinates[0]);
        if (coordinates.length > 1) {
          handleCordinateVal(coordinates);
          sub_area = new window.google.maps.Polygon({
            paths: coordinates,
            strokeColor: color[1],
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: color[1],
            fillOpacity: 0.35,
            editable: false,
          });

          sub_area.setMap(map);
          map.setOptions({
            // maxZoom: 10,
            // zoomControlOptions: {
            //   position: window.google.maps.ControlPosition.RIGHT_CENTER,
            // },
          });
          // const latitude = coords?.lat ? coords?.lat : -6.226996;
          // const longitude = coords?.lng ? coords?.lng : 106.819894;
          // var center = new window.google.maps.LatLng(latitude, longitude);
          // bounds.extend(center);
          map.fitBounds(bounds);
          // map.setCenter(center);

          coordinates = [];
        }
      } else {
        alert("option.geojson.type: MultiPolygon & Polygon");
      }


    }
    // });
  };

  const renderMarkerToMap = (coordinate) => {
    if (coordinate?.lat) {
      const latitude = coordinate?.lat ? coordinate?.lat : -6.226996;
      const longitude = coordinate?.lng ? coordinate?.lng : 106.819894;
      let center = new window.google.maps.LatLng(latitude, longitude);
      if (coordinate?.lat) {
        new window.google.maps.Marker({
          position: {
            lat: coordinate?.lat ? coordinate?.lat : -6.226996,
            lng: coordinate?.lng ? coordinate?.lng : 106.819894,
          },
          map: map,
        });
        // map.setOptions({
        //   maxZoom: 10,
        // });
        if (geofenceRadius !== "") {
          new window.google.maps.Circle({
            center: center,
            map: map,
            radius: geofenceRadius, // IN METERS.
            // fillOpacity: 0.3,
            strokeColor: "#ff0000",
            // strokeWeight: 0         // DON'T SHOW CIRCLE BORDER.
          });
        }
      }
      bounds.extend(center);
      map.fitBounds(bounds);
    }
  };

  return (
    <>
      <div
        className="maps"
        id={props?.id ? "cityPolygonmap" + props?.id : "cityPolygonmap"}
        style={{ height: "100%" }}
      ></div>
    </>
  );
};

export default GoogleCityPolygonMap;
