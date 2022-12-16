import React, { useEffect, useState, useRef } from "react";
import ReactDOM from "react-dom";
import ReactMapboxGl, { Marker, GeoJSONLayer, Feature, Source, Layer } from "react-mapbox-gl";
import DrawControl from "react-mapbox-gl-draw";
// import * as turf from "@turf/turf";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/PolygonGoogleMap.css";
import 'mapbox-gl/dist/mapbox-gl.css';
// import { Source, Layer } from 'react-map-gl';
import GeoJsonModel from "./GeoJsonModel";

const Map = ReactMapboxGl({
    accessToken:
        "pk.eyJ1IjoicHJvamFpeCIsImEiOiJjbDhqdG5sY3gwY2Q5M3hrbHZjdGdkamJzIn0.mPhWGNCZrBI_oPHREwVNsw"
});

const layerStyle = {
    'id': 'my-data',
    'type': 'fill',
    'source': 'my-data', // reference the data source
    'layout': {},
    'paint': {
    'fill-color': '#0080ff', // blue color fill
    'fill-opacity': 0.5
    }
    };

const layerStyle1 = {
    'id': 'outline',
    'type': 'line',
    'source': 'my-data',
    'layout': {},
    'paint': {
    'line-color': '#000',
    'line-width': 3
    }
    };    

const geojson = {
    "type": "Feature",
    "geometry": {
        "type": "Polygon",
        "coordinates": [
            [
                [-67.13734351262877, 45.137451890638886],
                [-66.96466, 44.8097],
                [-68.03252, 44.3252],
                [-69.06, 43.98],
                [-70.11617, 43.68405],
                [-70.64573401557249, 43.090083319667144],
                [-70.75102474636725, 43.08003225358635],
                [-70.79761105007827, 43.21973948828747],
                [-70.98176001655037, 43.36789581966826],
                [-70.94416541205806, 43.46633942318431],
                [-71.08482, 45.3052400000002],
                [-70.6600225491012, 45.46022288673396],
                [-70.30495378282376, 45.914794623389355],
                [-70.00014034695016, 46.69317088478567],
                [-69.23708614772835, 47.44777598732787],
                [-68.90478084987546, 47.184794623394396],
                [-68.23430497910454, 47.35462921812177],
                [-67.79035274928509, 47.066248887716995],
                [-67.79141211614706, 45.702585354182816],
                [-67.13734351262877, 45.137451890638886]
            ]
        ]
    }
};

const RASTER_SOURCE_OPTIONS = {
    "type": "raster",
    "tiles": [
        "https://someurl.com/512/{z}/{x}/{y}",
    ],
    "tileSize": 512
};

const MapboxPolygon = (props) => {
    const [lat, setlat] = useState(-34.397);
    const [lng, setlng] = useState(150.644);
    const [Layers, setLayers] = useState([]);
    const [FeaturesList, setFeaturesList] = useState([]);

    const onDrawCreate = ({ features }) => {
        setFeaturesList(current => [...current, features[0]]);
    };

    const onDrawUpdate = ({ features }) => {
        setFeaturesList(current =>
            current.map(obj => {
                if (obj.id === features[0].id) {
                    return { ...obj, geometry: features[0].geometry };
                }
                return obj;
            }),
        );
    };

    const onDrawDelete = ({ features }) => {
        setFeaturesList((current) =>
            current.filter((fruit) => fruit.id !== features[0].id)
        );
    };

    useEffect(() => {
        if (FeaturesList.length > 0) {
            const newfeature = new GeoJsonModel(FeaturesList);
            props.onChange(FeaturesList);
        }
    }, [FeaturesList]);

    useEffect(() => {
        if (props?.coordinates?.polygon_latlng.length > 0) {
            setLayers([]);
            props?.coordinates?.polygon_latlng.map((data) => {
                setLayers(current => [...current, new GeoJsonModel(data)]);
                // setLayers(props?.coordinates?.polygon_latlng);
            });
        }
    }, [props.coordinates]);

    useEffect(() => {
        if (props?.coords?.lng) {
            setlng(props?.coords?.lng);
        }
        if (props?.coords?.lat) {
            setlat(props?.coords?.lat);
        }
        setFeaturesList([]);
    }, [props?.coords]);

    const geojsonStyles = {
        lineLayout: {
            "line-join": "round",
            "line-cap": "round"
        },
        linePaint: {
            "line-color": "#ff11ff",
            "line-width": 4,
            "line-opacity": 1
        },
        symbolLayout: {
            "text-field": "{text}",
            "symbol-placement": "line",
            "text-rotation-alignment": "map",
            "text-offset": [-0.6, -0.6],
            "text-size": {
                base: 1,
                stops: [[9, 9], [14, 12]]
            }
        },
        symbolPaint: {
            "text-color": "rgba(0, 0, 0, 1)",
            "text-halo-color": "rgba(255, 255, 255, 1)",
            "text-halo-width": 2
        }
    };

    return (
        <div>
            <Map
                style="mapbox://styles/mapbox/streets-v9" // eslint-disable-line
                containerStyle={{
                    height: "400px",
                    width: "100%"
                }}
                // center={[lng, lat]}
                center={[-68.137343, 45.137451]}
                displayControlsDefault={false}
                controls={{
                    line_string: true,
                    polygon: false,
                    point: true,
                    trash: true
                }}
                zoom={[5]}
            >
                <Marker coordinates={[lng, lat]}>
                    <div className="marker temporary-marker"><span></span></div>
                </Marker>
                <DrawControl  onDrawCreate={onDrawCreate} onDrawUpdate={onDrawUpdate} onDrawDelete={onDrawDelete} />
                {Layers.length > 0 && Layers.map((layer, key) => (
                    {/* <Source id="my-data" type="geojson" data={{
                        'type': 'Feature',
                        'geometry': {
                        'type': 'Polygon',
                        // These coordinates outline Maine.
                        'coordinates': [
                        [
                        [-67.13734, 45.13745],
                        [-66.96466, 44.8097],
                        [-68.03252, 44.3252],
                        [-69.06, 43.98],
                        [-70.11617, 43.68405],
                        [-70.64573, 43.09008],
                        [-70.75102, 43.08003],
                        [-70.79761, 43.21973],
                        [-70.98176, 43.36789],
                        [-70.94416, 43.46633],
                        [-71.08482, 45.30524],
                        [-70.66002, 45.46022],
                        [-70.30495, 45.91479],
                        [-70.00014, 46.69317],
                        [-69.23708, 47.44777],
                        [-68.90478, 47.18479],
                        [-68.2343, 47.35462],
                        [-67.79035, 47.06624],
                        [-67.79141, 45.70258],
                        [-67.13734, 45.13745]
                        ]
                        ]
                        }
                        }}>
                        <Layer {...layerStyle} />
                        <Layer {...layerStyle1} />
                    </Source> */}
                    <Layer
  type="fill"
  paint={{
    "fill-color": "#0091cd",
    "fill-opacity": 0.2,
  }}
>
  <Feature
    coordinates={myPolygonCoordinates}
  />
</Layer>
                ))}
            </Map>
        </div>

    );
}

export default MapboxPolygon;
