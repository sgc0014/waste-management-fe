import React from "react";
// import ReactMapboxGl from "react-mapbox-gl";
import { Button } from "react-bootstrap";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/PolygonGoogleMap.css";
import { useEffect } from "react";    
    
// declare variables that will be used in this example
var myMap;                  // holds the map object drawn on the 
var myDrawingManager;       // holds drawing tools
var myField;                // holds the polygon we draw using drawing tools
var myInfoWindow;           // when our polygon is clicked, a dialog box 
                            // will open up. This variable holds that info
var centerpoint;            // center point of the map


const PolygonGoogleMap = (props) => {
  const googleM = window.google;
    /**
     * Initialization function that sets up the map
     */
    const initialize = () => {
        // build the map's center point
        centerpoint = new googleM.maps.LatLng(45.00495,-90.00052);

        // assign map the options of zoom, center point and set the map to
        // SATELLITE
        var mapOptions = {
            zoom: 10, 
            center: centerpoint, 
            mapTypeId: googleM.maps.MapTypeId.ROADMAP,
            // zoomControl: false,
        };

        // on our web page should be a <div> or <p> tag with id map-canvas
        // show the map in that element with the options listed above
        myMap = new googleM.maps.Map(
            document.getElementById('polygon-map-canvas'), 
            mapOptions
        );

        // create a dialog box but don't bind it to anything yet
        myInfoWindow = new googleM.maps.InfoWindow();

        // show drawing tools
        DrawingTools();
    }

     /**
     * Show drawing tools
     */
      const DrawingTools = () => {

        // drawingMode of NULL, which means that the map drawing tools will
        // have no default drawing tool selected. If drawingMode was set to 
        // googleM.maps.drawing.OverlayType.POLYGON, polygon would be auto-
        // selected
        // drawingModes can have multiple information. Over here only the
        // polygon capability is added along with the default of hand icon
        // Moreover, polygonOptions are specified as defaults
        myDrawingManager = new googleM.maps.drawing.DrawingManager({
            drawingMode: googleM.maps.drawing.OverlayType.POLYGON,
            drawingControl: true,
            drawingControlOptions: {
                position: googleM.maps.ControlPosition.TOP_CENTER,
                drawingModes: [
                    googleM.maps.drawing.OverlayType.POLYGON
                ]
            },
            polygonOptions: {
                draggable: true,
                editable: true,
                fillColor: '#cccccc',
                fillOpacity: 0.5,
                strokeColor: '#000000',
            }
        });
        myDrawingManager.setMap(myMap);

        // when polygon drawing is complete, an event is raised by the map
        // this function will listen to the event and work appropriately
        FieldDrawingCompletionListener();
      }

     /**
     * Using the drawing tools, when a polygon is drawn an event is raised. 
     * This function catches that event and hides the drawing tool. It also
     * makes the polygon non-draggable and non-editable. It adds custom 
     * properties to the polygon and generates a listener to listen to click
     * events on the created polygon
     */
      const FieldDrawingCompletionListener = () => {
        // capture the field, set selector back to hand, remove drawing
        googleM.maps.event.addListener(
            myDrawingManager,
            'polygoncomplete',
            function(polygon) {
                myField = polygon;
                ShowDrawingTools(false);
                PolygonEditable(false);
                AddPropertyToField();
                FieldClickListener();
            }
        );
      }

     /**
     * Show or hide drawing tools
     */
      const ShowDrawingTools = (val) => {
        myDrawingManager.setOptions({
            drawingMode: null,
            drawingControl: val
        });
      }

     /**
     * Allow or disallow polygon to be editable and draggable 
     */
      const PolygonEditable = (val) => {
        myField.setOptions({
            editable: val,
            draggable: val
        });
        myInfoWindow.close();
        return false;
      }

    /**
     * Add custom property to the polygon
     */
     const AddPropertyToField = () => {
        var obj = {
            'id':5,
            'grower':'Joe',
            'farm':'Dream Farm'
        };
        myField.objInfo = obj;
     }

    /**
     * Attach an event listener to the polygon. When a user clicks on the 
     * polygon, get a formatted message that contains links to re-edit the 
     * polygon, mark the polygon as complete, or delete the polygon. The message
     * appears as a dialog box
     */
     const FieldClickListener = () => {
        googleM.maps.event.addListener(
            myField,
            'click',
            function(event) {
                var message = GetMessage(myField);
                myInfoWindow.setOptions({ content: message });
                myInfoWindow.setPosition(event.latLng);
                myInfoWindow.open(myMap);
            }
        );
      }

    /**
     * Delete the polygon and show the drawing tools so that new polygon can be
     * created
     */
     const DeleteField = () => {
        myInfoWindow.close();
        myField.setMap(null);
        ShowDrawingTools(true);
     }

    /**
     * Get area of the drawn polygon in acres
     */
     const GetArea = (poly) => {
        var result = parseFloat(googleM.maps.geometry.spherical.computeArea(poly.getPath())) * 0.000247105;
        return result.toFixed(4);
     }

    /**
     * Get coordinates of the polygon and display information that should 
     * appear in the polygon's dialog box when it is clicked
     */
     const GetMessage = (polygon) => {
        var coordinates = polygon.getPath().getArray();
        var message = '';

        if (typeof myField != 'undefined') {
            message += '<h1 style="color:#000">Grower: ' 
                + myField.objInfo.grower + '<br>'
                + 'Farm: ' + myField.objInfo.farm + '</h1>';
        }

        message += '<div style="color:#000">This polygon has ' 
            + coordinates.length + ' points<br>'
            + 'Area is ' + GetArea(polygon) + ' acres</div>';

        var coordinateMessage = '<p style="color:#000">My coordinates are:<br>';
        for (var i = 0; i < coordinates.length; i++) {
            coordinateMessage += coordinates[i].lat() + ', ' 
                + coordinates[i].lng() + '<br>';
        }
        coordinateMessage += '</p>';

        message += '<p><a href="#" onClick="'+PolygonEditable(true)+'">Edit</a> '
            + '<a href="#" onClick="'+PolygonEditable(false)+'">Done</a> '
            + '<a href="#" onClick="'+DeleteField(myField)+'">Delete</a></p>'
            + coordinateMessage;

        return message;
     }

     useEffect(() => {
      if (props?.coords) {
        myMap?.setCenter({ lat: props?.coords.lat, lng: props?.coords?.lng });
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
          map: myMap,
        });
      }
    }, [props?.coords]);

  useEffect(() => {
    initialize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <p id="polygon-map-canvas" style={{height: "500px"}}></p>
    </div>
  );
};

export default PolygonGoogleMap;
