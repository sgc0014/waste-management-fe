import { useMemo } from "react";
import {
  GoogleMap,
  useLoadScript,
  Marker,
  Polygon,
  LoadScript,
} from "@react-google-maps/api";
import React, { useState, useRef, useCallback } from "react";

const Map = (props) => {
  //   const demo = {
  //     gmap2:
  //       '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d65364585.55409236!2d83.7740099433532!3d-0.6795618449940207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660046979989!5m2!1sen!2sin" width="900" height="340" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',

  //     gmap: '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d125155.04303516205!2d77.63299624541332!3d11.400639083320366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660045610978!5m2!1sen!2sin" width="900" height="340" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  //   };
  //   const { isLoaded } = useLoadScript({
  //     googleMapsApiKey: "AIzaSyClMBJz5d2q0Dr2vqHduZDI1R6p9TTZgtA",
  //   });

  //   if (!isLoaded) return <div>Loading...</div>;
  //   function Iframe(props) {
  //     return (
  //       <div
  //         dangerouslySetInnerHTML={{ __html: props.iframe ? props.iframe : "" }}
  //       />
  //     );
  //   }
  const [path, setPath] = useState([
    { lat: 52.52549080781086, lng: 13.398118538856465 },
    { lat: 52.48578559055679, lng: 13.36653284549709 },
    { lat: 52.48871246221608, lng: 13.44618372440334 },
  ]);
  // Define refs for Polygon instance and listeners
  const polygonRef = useRef(null);
  const listenersRef = useRef([]);

  // Call setPath with new edited path
  const onEdit = useCallback(() => {
    if (polygonRef.current) {
      const nextPath = polygonRef.current
        .getPath()
        .getArray()
        .map((latLng) => {
          return { lat: latLng.lat(), lng: latLng.lng() };
        });
      setPath(nextPath);
    }
  }, [setPath]);

  // Bind refs to current Polygon and listeners
  const onLoad = useCallback(
    (polygon) => {
      polygonRef.current = polygon;
      const path = polygon.getPath();
      listenersRef.current.push(
        path.addListener("set_at", onEdit),
        path.addListener("insert_at", onEdit),
        path.addListener("remove_at", onEdit)
      );
    },
    [onEdit]
  );

  // Clean up refs
  const onUnmount = useCallback(() => {
    listenersRef.current.forEach((lis) => lis.remove());
    polygonRef.current = null;
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <LoadScript
        id="script-loader"
        googleMapsApiKey="Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4"
        language="en"
        region="us"
      >
        <GoogleMap
          mapContainerClassName="App-map"
          center={{ lat: 52.52047739093263, lng: 13.36653284549709 }}
          zoom={12}
          version="weekly"
          on
        >
          <Polygon
            // Make the Polygon editable / draggable
            editable
            draggable
            path={path}
            // Event used when manipulating and adding points
            onMouseUp={onEdit}
            // Event used when dragging the whole Polygon
            onDragEnd={onEdit}
            onLoad={onLoad}
            onUnmount={onUnmount}
          />
        </GoogleMap>
      </LoadScript>
    </>
  );
};

export default Map;
