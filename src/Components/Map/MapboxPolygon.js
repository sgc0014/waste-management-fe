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

const polygonPaint = {
    'fill-color': '#dde4df',
    'fill-opacity': 0.8,
    'fill-outline-color': '#3bb2d0',
    // 'fill-outline-style': 'dashed'
};

const AllShapesPolygonCoords = [
    [
        [
            72.8113397900249,
            21.180222892670983
        ],
        [
            72.83021551813997,
            21.19939847177106
        ],
        [
            72.86036033766837,
            21.177858607931455
        ],
        [
            72.84063942769652,
            21.166036617327322
        ],
        [
            72.80964942631269,
            21.167612937324336
        ],
        [
            72.8113397900249,
            21.180222892670983
        ]
    ]
];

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
                setLayers(current => [...current, data?.geometry?.coordinates]);
            });
        }
    }, [props]);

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
                <DrawControl onDrawCreate={onDrawCreate} onDrawUpdate={onDrawUpdate} onDrawDelete={onDrawDelete} />
                {console.log("layers list ==> ", Layers)}
                {Layers.length > 0 && Layers.map((layer, key) => (
                    <>
                        {/* <Layer type="fill" paint={polygonPaint}>
                            <Feature coordinates={layer ? layer : []} />
                        </Layer> */}
                        {/* <GeoJSONLayer key={key} data={layer} symbolLayout={{
                        "text-field": "{place}",
                        "text-font": ["Open Sans Semibold", "Arial Unicode MS Bold"],
                        "text-offset": [0, 0.6],
                        "text-anchor": "top"
                    }} /> */}
                        {/* <Layer
                            type="fill"
                            paint={{ "fill-color": "#3bb2d0", "fill-opacity": .5 }}
                            id="testing"
                            sourceOptions={['religious', {
                                "type": 'geojson',
                                "data": { layer }
                            }]}
                            sourceId={'religious'}>
                        </Layer> */}
                    </>
                ))}
                {/* <Source id="source_id" geoJsonSource={geojson} /> */}
                {/* <Layer type="fill" id="layer_id" sourceId="source_id" /> */}
                {/* <Feature coordinates={[-0.13235092163085938, 51.518250335096376]} /> */}
            </Map>
        </div>

    );
}

export default MapboxPolygon;
