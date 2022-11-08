import React, { useState } from "react";
import ReactMapboxGl, { Layer, Feature, Marker, Source } from "react-mapbox-gl";
import { Button } from "react-bootstrap";
import DrawControl from "react-mapbox-gl-draw";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/PolygonGoogleMap.css";
import MarkerImg from "../../assets/images/Marker.png";
import { useEffect } from "react";

const Map = ReactMapboxGl({
  accessToken:
    "pk.eyJ1IjoiZGFpbWsiLCJhIjoiY2ttbmt2dzc2MXZ1bjJwcGZsZndoaGdkbiJ9.KzEXKpaGb0yYkV8Npdg65g",
});

var drawingManager;
var selectedShape;
var colors = ["#1E90FF", "#FF1493", "#32CD32", "#FF8C00", "#4B0082"];
var selectedColor;
var colorButtons = {};
var drawnPolygon = [];

const EditPolygonGoogleMap = (props) => {
  const google = window.google;
  console.log("edit polygon data ====> ");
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
      if (checkExist != -1) {
        var NewdrawnPolygon = drawnPolygon.splice(checkExist, 1);
      }
      selectedShape.setMap(null);
      props.onChange(drawnPolygon);
    }
  };

  const selectColor = (color) => {
    selectedColor = color;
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
      if (selectedShape.type === google.maps.drawing.OverlayType.POLYLINE) {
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
    // google.maps.event.addEventListener(button, "click", function () {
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
    var map = new google.maps.Map(document.getElementById("editpolygonmap"), {
      zoom: 8,
      center: new google.maps.LatLng(
        props.edit ? props.coordinates?.marker_latlng?.["lat"] : 52.25097,
        props.edit ? props.coordinates?.marker_latlng?.["lng"] : 20.97114
      ),
      mapTypeId: google.maps.MapTypeId.ROADMAP,
      disableDefaultUI: true,
      zoomControl: true,
    });

    new google.maps.Marker({
      position: props.coordinates?.marker_latlng,
      map: map,
    });

    drawnPolygon = props.coordinates?.polygon_latlng;
    var polygonsArray = [];
    // var bounds = new google.maps.LatLngBounds();
    // for (var i = 0; i < props.coordinates?.polygon_latlng?.length; i++) {
    //   var triangleCoords = [];
    //   for (var j = 0; j < props.coordinates?.polygon_latlng[i].length; j++) {
    //     triangleCoords.push(
    //       new google.maps.LatLng(
    //         parseFloat(props.coordinates?.polygon_latlng[i][j]["lat"]),
    //         parseFloat(props.coordinates?.polygon_latlng[i][j]["lng"])
    //       )
    //     );

    //     bounds.extend(triangleCoords[triangleCoords.length - 1])
    //   }

    //   polygonsArray.push(new google.maps.Polygon({
    //     paths: triangleCoords,
    //     draggable: props.editMode, // turn off if it gets annoying
    //     editable: props.editMode,
    //     strokeColor: "#1E90FF",
    //     strokeOpacity: 0.8,
    //     strokeWeight: 0,
    //     fillColor: "#1E90FF",
    //     fillOpacity: 0.45,
    //   }));

    //   polygonsArray[polygonsArray.length - 1].setMap(map);
    // }

    // map.fitBounds(bounds);

    var polyOptions = {
      strokeWeight: 0,
      fillOpacity: 0.45,
      editable: props.editMode,
      draggable: props.editMode,
    };

    // Creates a drawing manager attached to the map that allows the user to draw
    // markers, lines, and shapes.
    var existingPolygon = null;
    if (typeof props.coordinates?.polygon_latlng !== "undefined") {
      if (!google.maps.Polygon.prototype.getBounds) {
        google.maps.Polygon.prototype.getBounds = function () {
          var bounds = new google.maps.LatLngBounds();
          this.getPath().forEach(function (element, _) {
            bounds.extend(element);
          });
          return bounds;
        };
      }

      /**
       * used for tracking polygon bounds changes within the drawing manager
       */
      google.maps.Polygon.prototype.enableCoordinatesChangedEvent =
        function () {
          var me = this,
            isBeingDragged = false,
            triggerCoordinatesChanged = function () {
              //broadcast normalized event
              google.maps.event.trigger(me, "coordinates_changed");
            };

          //if  the overlay is being dragged, set_at gets called repeatedly, so either we can debounce that or igore while dragging, ignoring is more efficient
          google.maps.event.addListener(me, "dragstart", function () {
            isBeingDragged = true;
          });

          //if the overlay is dragged
          google.maps.event.addListener(me, "dragend", function () {
            triggerCoordinatesChanged();
            isBeingDragged = false;
          });

          //or vertices are added to any of the possible paths, or deleted
          var paths = me.getPaths();
          paths.forEach(function (path, i) {
            google.maps.event.addListener(path, "insert_at", function () {
              triggerCoordinatesChanged();
            });
            google.maps.event.addListener(path, "set_at", function () {
              if (!isBeingDragged) {
                triggerCoordinatesChanged();
              }
            });
            google.maps.event.addListener(path, "remove_at", function () {
              triggerCoordinatesChanged();
            });
          });
        };

      function extractPolygonPoints(data) {
        var MVCarray = data.getPath().getArray();
        return MVCarray;
        var to_return = MVCarray.map(function (point) {
          return `(${point.lat()},${point.lng()})`;
        });
        // first and last must be same
        return to_return.concat(to_return[0]).join(",");
      }

      // existingPolygon = new google.maps.Polygon({
      //     paths: points,
      //     editable: true,
      //     draggable: false,
      //     map: map,
      //     ...polyOptions
      // });
      // map.fitBounds(existingPolygon.getBounds());

      var bounds = new google.maps.LatLngBounds();
      for (var i = 0; i < props.coordinates?.polygon_latlng?.length; i++) {
        var triangleCoords = [];
        for (var j = 0; j < props.coordinates?.polygon_latlng[i].length; j++) {
          triangleCoords.push(
            new google.maps.LatLng(
              parseFloat(props.coordinates?.polygon_latlng[i][j]["lat"]),
              parseFloat(props.coordinates?.polygon_latlng[i][j]["lng"])
            )
          );

          bounds.extend(triangleCoords[triangleCoords.length - 1]);
        }

        polygonsArray.push(
          new google.maps.Polygon({
            paths: triangleCoords,
            draggable: props.editMode, // turn off if it gets annoying
            editable: props.editMode,
            strokeColor: "#1E90FF",
            strokeOpacity: 0.8,
            strokeWeight: 0,
            fillColor: "#1E90FF",
            fillOpacity: 0.45,
          })
        );

        polygonsArray[polygonsArray.length - 1].setMap(map);
      }
      console.log("length of polygon ==> ", polygonsArray?.length);
      for (var k = 0; k < polygonsArray?.length; k++) {
        polygonsArray[k].enableCoordinatesChangedEvent();
        google.maps.event.addListener(
          polygonsArray[k],
          "coordinates_changed",
          function () {
            var coords = polygonsArray[k];
            // var coords = polygonsArray[k]["latLngs"]["Rd"][0]["Rd"];
            //  drawnPolygon.push(coords);
            //  props.onChange(drawnPolygon);
          }
        );
      }
      map.fitBounds(bounds);

      // My guess is to use a conditional statement to check if the map has any coordinates saved?
    }
    drawingManager = new google.maps.drawing.DrawingManager({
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

    google.maps.event.addListener(
      drawingManager,
      "overlaycomplete",
      function (e) {
        var newShape = e.overlay;

        newShape.type = e.type;

        if (e.type !== google.maps.drawing.OverlayType.MARKER) {
          // Switch back to non-drawing mode after drawing a shape.
          drawingManager.setDrawingMode(null);

          // Add an event listener that selects the newly-drawn shape when the user
          // mouses down on it.
          google.maps.event.addListener(newShape, "click", function (e) {
            console.log("chekc 0 ");
            if (e.vertex !== undefined) {
              if (newShape.type === google.maps.drawing.OverlayType.POLYGON) {
                var path = newShape.getPaths().getAt(e.path);
                path.removeAt(e.vertex);
                if (path.length < 3) {
                  newShape.setMap(null);
                }
              }
              if (newShape.type === google.maps.drawing.OverlayType.POLYLINE) {
                var path = newShape.getPath();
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
          google.maps.event.addListener(newShape, "click", function (e) {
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
    google.maps.event.addListener(
      drawingManager,
      "drawingmode_changed",
      clearSelection
    );
    google.maps.event.addListener(map, "click", clearSelection);
    // google.maps.event.addEventListener(
    //   document.getElementById("delete-button"),
    //   "click",
    //   deleteSelectedShape
    // );

    buildColorPalette();

    // SearchBox code
    // Create the search box and link it to the UI element.
    // var input = document.getElementById("address-pac-input");
    // var searchBox = new google.maps.places.SearchBox(input);

    // Bias the SearchBox results towards current map's viewport.
    // map.addListener("bounds_changed", function () {
    //   searchBox.setBounds(map.getBounds());
    // });

    // var markers = [];
    // Listen for the event fired when the user selects a prediction and retrieve
    // more details for that place.
    // searchBox.addListener("places_changed", function () {
    //   var places = searchBox.getPlaces();

    //   if (places.length === 0) {
    //     return;
    //   }

    //   // Clear out the old markers.
    //   markers.forEach(function (marker) {
    //     marker.setMap(null);
    //   });
    //   markers = [];

    //   // For each place, get the icon, name and location.
    //   var bounds = new google.maps.LatLngBounds();
    //   places.forEach(function (place) {
    //     if (!place.geometry) {
    //       console.log("Returned place contains no geometry");
    //       return;
    //     }
    //     var icon = {
    //       url: place.icon,
    //       size: new google.maps.Size(71, 71),
    //       origin: new google.maps.Point(0, 0),
    //       anchor: new google.maps.Point(17, 34),
    //       scaledSize: new google.maps.Size(25, 25),
    //     };

    //     // Create a marker for each place.
    //     markers.push(
    //       new google.maps.Marker({
    //         map: map,
    //         icon: icon,
    //         title: place.name,
    //         position: place.geometry.location,
    //       })
    //     );

    //     if (place.geometry.viewport) {
    //       // Only geocodes have viewport.
    //       bounds.union(place.geometry.viewport);
    //     } else {
    //       bounds.extend(place.geometry.location);
    //     }
    //   });
    //   map.fitBounds(bounds);
    //   props.onClick(places[0].geometry.location);
    // });
  };

  useEffect(() => {
    initialize();
  }, [props.coordinates, props.editMode]);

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
      <div id="editpolygonmap"></div>
    </div>
  );
};

export default EditPolygonGoogleMap;
