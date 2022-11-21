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
  const { address, coords, handleCordinateVal = () => {} } = props;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.option, address, coords]);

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
        lat: coords?.lat ? coords?.lat : -6.226996,
        lng: coords?.lng ? coords?.lng : 106.819894,
      },
      zoom: 10,
      zoomControl: true,
      zoomControlOptions: {
        position: window.google.maps.ControlPosition.RIGHT_CENTER,
      },
      scrollwheel: false,
      streetViewControl: false,
      mapTypeControl: false,
      mapTypeId: "roadmap",
    });

    if (coords?.lat) {
      // var center = new window.google.maps.LatLng(
      //   coords?.lat ? coords?.lat : -6.226996,
      //   coords?.lng ? coords?.lng : 106.819894
      // );
      // const marker = new window.google.maps.Marker({
      //   position: {
      //     lat: coords?.lat ? coords?.lat : -6.226996,
      //     lng: coords?.lng ? coords?.lng : 106.819894,
      //   },
      //   map: map,
      // });
      // var circle = new window.google.maps.Circle({
      //   center: center,
      //   map: map,
      //   radius: geofenceRadius, // IN METERS.
      //   // fillOpacity: 0.3,
      //   strokeColor: "#ff0000",
      //   // strokeWeight: 0         // DON'T SHOW CIRCLE BORDER.
      // });
    }
    const latitude = coords?.lat ? coords?.lat : -6.226996;
    const longitude = coords?.lng ? coords?.lng : 106.819894;
    let center = new window.google.maps.LatLng(latitude, longitude);
    bounds.extend(center);
    map.fitBounds(bounds);
    map.setCenter(center);
  };

  const renderCoordinate = (paths) => {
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
        renderCoordinate(option.geojson.coordinates[0][0]);
      } else if (option.geojson.type === "Polygon") {
        renderCoordinate(option.geojson.coordinates[0]);
      } else {
        alert("option.geojson.type: MultiPolygon & Polygon");
      }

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
          maxZoom: 10,
          zoomControlOptions: {
            position: window.google.maps.ControlPosition.RIGHT_CENTER,
          },
        });
        const latitude = coords?.lat ? coords?.lat : -6.226996;
        const longitude = coords?.lng ? coords?.lng : 106.819894;
        var center = new window.google.maps.LatLng(latitude, longitude);
        bounds.extend(center);
        map.fitBounds(bounds);
        // map.setCenter(center);

        coordinates = [];
      }
    }
    // });
  };

  // const handleChange = (option) => {
  //   initMap();
  //   renderToMaps(option);
  // };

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
