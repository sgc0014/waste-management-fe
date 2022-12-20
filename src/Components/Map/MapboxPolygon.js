import React, { useEffect, useState, useRef } from "react";
import ReactDOM from "react-dom";
import MapGL, { Marker } from '@urbica/react-map-gl';
import Draw from '@urbica/react-map-gl-draw';
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/PolygonGoogleMap.css";
import 'mapbox-gl/dist/mapbox-gl.css';
import GeoJsonModel from "./GeoJsonModel";

let MAPBOX_ACCESS_TOKEN = "pk.eyJ1IjoicHJvamFpeCIsImEiOiJjbDhqdG5sY3gwY2Q5M3hrbHZjdGdkamJzIn0.mPhWGNCZrBI_oPHREwVNsw";

const MapboxPolygon = (props) => {
    const [lat, setlat] = useState(-34.397);
    const [lng, setlng] = useState(150.644);
    const [Layers, setLayers] = useState([]);
    const [mode, setMode] = useState('simple_select');
    const [selectedFeatureId, setSelectedFeatureId] = useState("");
    const [layerdata, setlayerdata] = useState({
        type: 'FeatureCollection',
        features: [
            {
                type: 'Feature',
                properties: {},
                geometry: {
                    coordinates: [-122.41411987304815, 37.792209769935084],
                    type: 'Polygon'
                }
            }
        ]
    });

    const onDrawCreate = ({ features }) => {
        setLayers(current => [...current, features[0]]);
    };

    const onDrawUpdate = ({ features }) => {
        setLayers(current =>
            current.map(obj => {
                if (obj.id === features[0].id) {
                    return { ...obj, geometry: features[0].geometry };
                }
                return obj;
            }),
        );
    };

    const onDrawDelete = ({ features }) => {
        setLayers((current) =>
            current.filter((fruit) => fruit.id !== features[0].id)
        );
    };

    useEffect(() => {
        if (props?.coordinates?.polygon_latlng.length > 0) {
            setLayers([]);
            props?.coordinates?.polygon_latlng.map((data) => {
                if (data?.geometry?.coordinates) {
                    setLayers(current => [...current, data]);
                }
            });
        }
    }, [props?.coordinates?.polygon_latlng]);

    useEffect(() => {
        if (Layers.length > 0) {
            props.onChange(Layers);
        }
        setlayerdata({
            type: 'FeatureCollection',
            features: Layers
        });
    }, [Layers]);

    useEffect(() => {
        if (props?.coords?.lng) {
            setlng(props?.coords?.lng);
        }
        if (props?.coords?.lat) {
            setlat(props?.coords?.lat);
        }
    }, [props?.coords]);

    const onDrawSelectionChange = ({ features }) => {
        if (features.length > 0) {
            const feature = new GeoJsonModel(features[0]);
            setSelectedFeatureId(feature.getId());
            console.log("get id of polygon ==> ", feature.getId());
            //   dispatch(selectLayer(feature.getId()));
        } else {
            //   dispatch(selectLayer(null));
        }
    };

    return (
        <div>
            <MapGL
                style={{ width: '100%', height: '400px', cursor: (mode === 'draw_polygon' ? 'crosshair' : '') }}
                mapStyle='mapbox://styles/mapbox/streets-v9'
                accessToken={MAPBOX_ACCESS_TOKEN}
                latitude={lat}
                longitude={lng}
                zoom={11}
            >
                <Marker
                    longitude={lng}
                    latitude={lat}
                >
                    <div className="marker temporary-marker"><span></span></div>
                </Marker>
                <Draw data={layerdata}
                    mode={mode} modeOptions={{ featureId: selectedFeatureId || '' }}
                    onDrawModeChange={({ mode }) => setMode(mode)}
                    onChange={(data) => setlayerdata(data)} onDrawCreate={onDrawCreate} onDrawUpdate={onDrawUpdate} onDrawDelete={onDrawDelete} onDrawSelectionChange={onDrawSelectionChange} />
            </MapGL>
        </div>
    );
}

export default MapboxPolygon;
