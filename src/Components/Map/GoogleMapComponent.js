import React from "react"
import { compose, withProps, lifecycle } from "recompose"
import { withScriptjs, withGoogleMap, GoogleMap, Marker, Polygon } from "react-google-maps";
import { DrawingManager } from 'react-google-maps/lib/components/drawing/DrawingManager';
const data = [{
    "area": "Zone2",
    "cartamount": "",
    "extra_shippingamount": "",
    "polygon": [
      {
        "id_polygon": 1,
        "coord": [
          {
            "lat": 11.174036305817275,
            "lng": 76.3754534171875
          },
          {
            "lat": 10.526644973776667,
            "lng": 76.6061663078125
          },
          {
            "lat": 10.75339097376777,
            "lng": 77.47957939375
          }
        ]
      },
      {
        "id_polygon": 2,
        "coord": [
          {
            "lat": 11.28179683077826,
            "lng": 75.89857811201172
          },
          {
            "lat": 10.774977003245414,
            "lng": 76.16774315107422
          },
          {
            "lat": 11.292570666429365,
            "lng": 76.91481346357422
          }
        ]
      }
    ],
    "shippingamount": ""
  },
  {
    "area": "Zone3",
    "cartamount": "",
    "extra_shippingamount": "",
    "polygon": [
      {
        "id_polygon": 1,
        "coord": [
          {
            "lat": 11.174036305817275,
            "lng": 76.3754534171875
          },
          {
            "lat": 10.526644973776667,
            "lng": 76.6061663078125
          },
          {
            "lat": 10.75339097376777,
            "lng": 77.47957939375
          }
        ]
      },
      {
        "id_polygon": 2,
        "coord": [
          {
            "lat": 11.28179683077826,
            "lng": 75.89857811201172
          },
          {
            "lat": 10.774977003245414,
            "lng": 76.16774315107422
          },
          {
            "lat": 11.292570666429365,
            "lng": 76.91481346357422
          }
        ]
      }
    ],
    "shippingamount": ""
  }
  ];

const GoogleMapComponent = compose(
  withProps({
    googleMapURL: "https://maps.googleapis.com/maps/api/js?key=AIzaSyCtlbx-qwXcC0WrPsF7tPuWUgv1OQABCc4&v=3.exp&libraries=geometry,drawing,places",
    loadingElement: <div style={{ height: `100%` }} />,
    containerElement: <div style={{ height: `400px` }} />,
    mapElement: <div style={{ height: `100%` }} />,
  }),
  lifecycle({
    componentWillMount() {
      const refs = {}
      let polygonRef = [];
      
      this.setState({
        drawingControlEnabled: true,
        polygon: null,
        visible: true,
        polygonData: data,
        zoneIndex: null,
        center: { lat: 40.756795, lng: -73.954298 },
        addNewZone: null,
        onSearchBoxMounted: ref => {
          refs.searchBox = ref;
        },
        onPlacesChanged: () => {
          const places = refs.searchBox.getPlaces();

          this.setState({
            places,
          });
        },
        _onMousedown: ref => {
            //get the reference of the polygon then used the ref as it's index so that you can get the specific polygon
            const polygon = polygonRef[ref].getPath();
            console.log(polygon);
            //add event listeners for the polygon changes and pass the polygon as parameter to the function you need, you also need to pass the ref (or index)
            window.google.maps.event.addListener(polygon, 'set_at', () => {
              this._getPolygonNewPaths(polygon, ref);
            });
            window.google.maps.event.addListener(polygon, 'insert_at', () => {
              this._getPolygonNewPaths(polygon, ref);
            });
            window.google.maps.event.addListener(polygon, 'remove_at', () => {
              this._getPolygonNewPaths(polygon, ref);
            });
          },
          _getPolygonNewPaths: (polygon, ref) => {
            let polygonPaths = [];
            polygon.getArray().forEach((path) => {
              const line = {
                lat: path.lat(),
                lng: path.lng()
              };
              polygonPaths.push(line);
            });
            //this is the new polygon paths which includes what you editted
            console.log('new polygonpaths', polygonPaths);
            //you will see the current value of that polygon paths in your state
            console.log('current polygonpaths from state',
              this.state.polygonData[this.state.zoneIndex].polygon[ref].coord
            );
            //put this current value of your polygonData to a variable holder
            const newPolygon = this.state.polygonData;
            //change the value of the polygon path to the variable that holds yout current polygonData
            newPolygon[this.state.zoneIndex].polygon[ref].coord = polygonPaths;
            //This is now the value of your changed polygonData
            console.log('changed polygon data in variable hiolder', newPolygon);
        //now change the polygon Data state to the changed polygonData
            this.setState({
              polygonData: newPolygon
            });
            console.log('changed Polygon Data in state', this.state.polygonData);
          },
        //function that will put all the polygon ref in the array since polygons will be iterated base on the json data
          _polyRef: ref => {
            polygonRef.push(ref);
          },
          _getPaths: data => {
            console.log("get drawn paths ==> ", data);
          },
          onPolygonComplete: async (polygon) => {
            // var polygonBounds = polygon.getPath();
           
            // for (var i = 0; i < polygonBounds.length; i++) {
            //      var point = {
            //        lat: polygonBounds.getAt(i).lat(),
            //        lng: polygonBounds.getAt(i).lng(),
            //        type: type,
            //      };
            //     data.push(point);
            // }
          }  
      })
    },
    componentDidMount() {
        console.log('original value of your json data', this.state.polygonData);
    }
  }),
  withScriptjs,
  withGoogleMap
)((props) =>
  <GoogleMap
    defaultZoom={8}
    defaultCenter={{ lat: props.lat, lng: props.lng }}
    center={{ lat: props.lat, lng: props.lng }}
    mapTypeId={window.google.maps.MapTypeId.ROADMAP}
  >
    {props.isMarkerShown && <Marker position={{ lat: props.lat, lng: props.lng }} />}
    {props.DrawPolygon === true && (
        <DrawingManager
          defaultDrawingMode={window.google.maps.drawing.OverlayType.POLYGON}
          defaultOptions={{
            drawingControl: true,
            drawingControlOptions: {
              position: window.google.maps.ControlPosition.TOP_CENTER,
              drawingModes: [window.google.maps.drawing.OverlayType.POLYGON]
            },
            polygonOptions: { editable: true, draggable: true }
          }}
          onPolygonComplete={props.onPolygonComplete}
        //   onPolygonComplete={value => props._getPaths(value)}
        />
        )}

        {props.polygon !== null &&
          props.polygon.map((poly, index) => (
            <Polygon
              ref={ref => {
                props._polyRef(ref);
              }}
              paths={poly.coord}
              onMouseDown={() => {
                props._onMousedown(index);
              }}
              editable
              options={{
                strokeColor: "#FF0000",
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: "#FF0000",
                fillOpacity: 0.35
              }}
            />
          ))}
  </GoogleMap>
);

export default GoogleMapComponent;
