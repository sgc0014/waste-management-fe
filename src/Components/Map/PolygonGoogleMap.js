import React from "react";
// import ReactMapboxGl from "react-mapbox-gl";
import { Button } from "react-bootstrap";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/PolygonGoogleMap.css";
import { useEffect } from "react";

// const Map = ReactMapboxGl({
//   accessToken:
//     "pk.eyJ1IjoiZGFpbWsiLCJhIjoiY2ttbmt2dzc2MXZ1bjJwcGZsZndoaGdkbiJ9.KzEXKpaGb0yYkV8Npdg65g",
// });

let drawingManager;
let selectedShape;
let colors = ["#1E90FF", "#FF1493", "#32CD32", "#FF8C00", "#4B0082"];
// let selectedColor;
let colorButtons = {};
let drawnPolygon = [];
let map;

const PolygonGoogleMap = (props) => {
  const googleM = window.google;
  // const [polygonMap, setpolygonMap] = useState("");

  const clearSelection = () => {
    if (selectedShape) {
      if (selectedShape.type !== "marker") {
        selectedShape.setEditable(false);
      }

      selectedShape = null;
    }
  };

  const setSelection = (shape) => {
    if (shape.type !== "marker") {
      clearSelection();
      shape.setEditable(true);
      selectColor(shape.get("fillColor") || shape.get("strokeColor"));
    }
    selectedShape = shape;
  };

  const deleteSelectedShape = () => {
    if (selectedShape) {
      var selectedShapeCoords = selectedShape.getPath().getArray();
      var checkExist = drawnPolygon.indexOf(selectedShapeCoords);
      if (checkExist !== -1) {
        drawnPolygon.splice(checkExist, 1);
      }
      selectedShape.setMap(null);
      props.onChange(drawnPolygon);
    }
  };

  const selectColor = (color) => {
    // selectedColor = color;
    for (var i = 0; i < colors.length; ++i) {
      var currColor = colors[i];
      colorButtons[currColor].style.border =
        currColor === color ? "2px solid #789" : "2px solid #fff";
    }

    // Retrieves the current options from the drawing manager and replaces the
    // stroke or fill color as appropriate.
    var polylineOptions = drawingManager.get("polylineOptions");
    polylineOptions.strokeColor = color;
    drawingManager.set("polylineOptions", polylineOptions);

    var rectangleOptions = drawingManager.get("rectangleOptions");
    rectangleOptions.fillColor = color;
    drawingManager.set("rectangleOptions", rectangleOptions);

    var circleOptions = drawingManager.get("circleOptions");
    circleOptions.fillColor = color;
    drawingManager.set("circleOptions", circleOptions);

    var polygonOptions = drawingManager.get("polygonOptions");
    polygonOptions.fillColor = color;
    drawingManager.set("polygonOptions", polygonOptions);
  };

  const setSelectedShapeColor = (color) => {
    if (selectedShape) {
      if (selectedShape.type === googleM.maps.drawing.OverlayType.POLYLINE) {
        selectedShape.set("strokeColor", color);
      } else {
        selectedShape.set("fillColor", color);
      }
    }
  };

  const makeColorButton = (color) => {
    var button = document.createElement("span");
    button.className = "color-button";
    button.style.backgroundColor = color;
    button.click(function () {
      selectColor(color);
      setSelectedShapeColor(color);
    });
    // googleM.maps.event.addEventListener(button, "click", function () {
    //   selectColor(color);
    //   setSelectedShapeColor(color);
    // });

    return button;
  };

  const buildColorPalette = () => {
    var colorPalette = document.getElementById("color-palette");
    for (var i = 0; i < colors.length; ++i) {
      var currColor = colors[i];
      var colorButton = makeColorButton(currColor);
      colorPalette.appendChild(colorButton);
      colorButtons[currColor] = colorButton;
    }
    selectColor(colors[0]);
  };

  const initialize = () => {
    map = new googleM.maps.Map(document.getElementById("polygonmap"), {
      zoom: 12,
      // center: new googleM.maps.LatLng(props?.coords?.lat, props?.coords?.lat),
      center: { lat: props?.coords?.lat, lng: props?.coords?.lng },
      mapTypeId: googleM.maps.MapTypeId.ROADMAP,
      disableDefaultUI: true,
      zoomControl: false,
    });

    // setpolygonMap(map);

    var polyOptions = {
      strokeWeight: 0,
      fillOpacity: 0.45,
      editable: true,
      draggable: true,
    };
    // Creates a drawing manager attached to the map that allows the user to draw
    // markers, lines, and shapes.
    drawingManager = new googleM.maps.drawing.DrawingManager({
      drawingMode: null,
      markerOptions: {
        draggable: true,
      },
      polylineOptions: {
        editable: true,
        draggable: true,
      },
      rectangleOptions: polyOptions,
      circleOptions: polyOptions,
      polygonOptions: polyOptions,
      map: map,
    });

    googleM.maps.event.addListener(
      drawingManager,
      "overlaycomplete",
      function (e) {
        var newShape = e.overlay;

        newShape.type = e.type;

        if (e.type !== googleM.maps.drawing.OverlayType.MARKER) {
          // Switch back to non-drawing mode after drawing a shape.
          drawingManager.setDrawingMode(null);

          // Add an event listener that selects the newly-drawn shape when the user
          // mouses down on it.
          googleM.maps.event.addListener(newShape, "click", function (e) {
            let path
            if (e.vertex !== undefined) {
              if (newShape.type === googleM.maps.drawing.OverlayType.POLYGON) {
                path = newShape.getPaths().getAt(e.path);
                path.removeAt(e.vertex);
                if (path.length < 3) {
                  newShape.setMap(null);
                }
              }
              if (newShape.type === googleM.maps.drawing.OverlayType.POLYLINE) {
                path = newShape.getPath();
                path.removeAt(e.vertex);
                if (path.length < 2) {
                  newShape.setMap(null);
                }
              }
            }
            setSelection(newShape);
          });
          setSelection(newShape);
        } else {
          googleM.maps.event.addListener(newShape, "click", function (e) {
            setSelection(newShape);
          });
          setSelection(newShape);
        }

        var coords = e.overlay.getPath().getArray();
        drawnPolygon.push(coords);
        props.onChange(drawnPolygon);
      }
    );
    // Clear the current selection when the drawing mode is changed, or when the
    // map is clicked.
    googleM.maps.event.addListener(
      drawingManager,
      "drawingmode_changed",
      clearSelection
    );
    googleM.maps.event.addListener(map, "click", clearSelection);
    // googleM.maps.event.addEventListener(
    //   document.getElementById("delete-button"),
    //   "click",
    //   deleteSelectedShape
    // );

    buildColorPalette();

    // SearchBox code
    // Create the search box and link it to the UI element.
    var input = document.getElementById("address-pac-input");
    var searchBox = new googleM.maps.places.SearchBox(input);

    // Bias the SearchBox results towards current map's viewport.
    map.addListener("bounds_changed", function () {
      searchBox.setBounds(map.getBounds());
    });

    var markers = [];
    // Listen for the event fired when the user selects a prediction and retrieve
    // more details for that place.
    searchBox.addListener("places_changed", function () {
      var places = searchBox.getPlaces();
      if (places.length === 0) {
        return;
      }

      // Clear out the old markers.
      markers.forEach(function (marker) {
        marker.setMap(null);
      });
      markers = [];

      // For each place, get the icon, name and location.
      var bounds = new googleM.maps.LatLngBounds();
      places.forEach(function (place) {
        if (!place.geometry) {
          return;
        }
        var icon = {
          url: place.icon,
          size: new googleM.maps.Size(71, 71),
          origin: new googleM.maps.Point(0, 0),
          anchor: new googleM.maps.Point(17, 34),
          scaledSize: new googleM.maps.Size(25, 25),
        };
        // Create a marker for each place.
        markers.push(
          new googleM.maps.Marker({
            map: map,
            icon: icon,
            title: place.name,
            position: place.geometry.location,
          })
        );
        if (place.geometry.viewport) {
          // Only geocodes have viewport.
          bounds.union(place.geometry.viewport);
        } else {
          bounds.extend(place.geometry.location);
        }
      });
      map.fitBounds(bounds);
      props.handleAddressChange(places[0].formatted_address);
      props.onClick(places[0].geometry.location);
    });
  };

  useEffect(() => {
    if (props?.coords) {
      map?.setCenter({ lat: props?.coords.lat, lng: props?.coords?.lng });
      var latLng = new googleM.maps.LatLng(props?.coords.lat, props?.coords.lng);
      var icon = {
        url: props.MarkerIcon,
        size: new googleM.maps.Size(71, 71),
        origin: new googleM.maps.Point(0, 0),
        anchor: new googleM.maps.Point(17, 34),
        scaledSize: new googleM.maps.Size(25, 25),
      };
      new googleM.maps.Marker({
        position: latLng,
        // title: 'Marker',
        icon: icon,
        map: map,
      });
    }
  }, [props?.coords]);

  useEffect(() => {
    initialize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div id="panel" style={{ display: "none" }}>
        <div id="color-palette"></div>
        <div>
          <Button
            className="zone-btn delete-polygon"
            onClick={deleteSelectedShape}
          >
            Delete Selected Shape
          </Button>
        </div>
      </div>
      <div id="polygonmap"></div>
    </div>
  );
};

export default PolygonGoogleMap;
