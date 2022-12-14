import React, { useEffect, useState, useRef } from "react";
import ReactDOM from "react-dom";
import ReactMapboxGl, { Marker, GeoJSONLayer, Feature, Source, Layer } from "react-mapbox-gl";
import DrawControl from "react-mapbox-gl-draw";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/PolygonGoogleMap.css";
// import { Source, Layer } from 'react-map-gl';
import GeoJsonModel from "./GeoJsonModel";

const Map = ReactMapboxGl({
    accessToken:
        "pk.eyJ1IjoicHJvamFpeCIsImEiOiJjbDhqdG5sY3gwY2Q5M3hrbHZjdGdkamJzIn0.mPhWGNCZrBI_oPHREwVNsw"
});

const layerStyle = {
    id: 'point',
    type: 'circle',
    paint: {
        'circle-radius': 10,
        'circle-color': '#007cbf'
    }
};

const geojson = {
    type: 'FeatureCollection',
    features: [
        { type: 'Feature', geometry: { type: 'Point', coordinates: [-122.4, 37.8] } }
    ]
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

    return (
        <div>
            <Map
                style="mapbox://styles/mapbox/streets-v9" // eslint-disable-line
                containerStyle={{
                    height: "400px",
                    width: "100%"
                }}
                center={[lng, lat]}
                displayControlsDefault={false}
                controls={{
                    line_string: true,
                    polygon: false,
                    point: true,
                    trash: true
                }}
                zoom={[10]}
            >
                <Marker coordinates={[lng, lat]}>
                    <div className="marker temporary-marker"><span></span></div>
                </Marker>
                <DrawControl onDrawCreate={onDrawCreate} onDrawUpdate={onDrawUpdate} onDrawDelete={onDrawDelete} />
                {console.log("layers list ==> ", Layers)}
                {Layers.length > 0 && Layers.map((layer, key) => (
                    // <Source id="my-data" type="geojson" data={layer}>
                    //     <Layer {...layerStyle} />
                    // </Source>
                    <GeoJSONLayer key={key} data={layer} symbolLayout={{
                        "text-field": "{place}",
                        "text-font": ["Open Sans Semibold", "Arial Unicode MS Bold"],
                        "text-offset": [0, 0.6],
                        "text-anchor": "top"
                    }} />
                ))}
                <Feature coordinates={[-0.13235092163085938, 51.518250335096376]} />
            </Map>
        </div>

    );
}

export default MapboxPolygon;
