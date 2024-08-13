import React, { useEffect } from "react";
import { withTranslation } from "react-i18next";

// const { compose, withProps, lifecycle } = require("recompose");
// const {
//   withScriptjs,
// } = require("react-google-maps");
// const { StandaloneSearchBox } = require("react-google-maps/lib/components/places/StandaloneSearchBox");

// const GoogleSearchBox = compose(
//   withProps({
//     googleMapURL: "https://maps.googleapis.com/maps/api/js?key=AIzaSyCtlbx-qwXcC0WrPsF7tPuWUgv1OQABCc4&v=3.exp&libraries=geometry,drawing,places",
//     loadingElement: <div style={{ height: `100%` }} />,
//     containerElement: <div style={{ height: `400px` }} />,
//   }),
//   lifecycle({
//     componentWillMount() {
//       const refs = {}

//       this.setState({
//         places: [],
//         onSearchBoxMounted: ref => {
//           refs.searchBox = ref;
//         },
//         onPlacesChanged: () => {
//           const places = refs.searchBox.getPlaces();

//           this.setState({
//             places,
//           });
//         },
//       })
//     },
//   }),
//   withScriptjs
// )(props => {
//   useEffect(() => {
//     console.log("get place icon ==> ", props.places);
//     props?.places.length > 0 && props?.places?.map(({ place_id, formatted_address, geometry: { location }, icon }) => {
//       props.handleAddressCoords({ address: formatted_address, lat: location.lat(), lng: location.lng(), icon: icon });
//     })
//   }, [props.places]);

//   return (
//     <>
//       <div data-standalone-searchbox="">
//         <StandaloneSearchBox
//           ref={props.onSearchBoxMounted}
//           bounds={props.bounds}
//           onPlacesChanged={props.onPlacesChanged}
//         >
//           <input
//             type="text"
//             placeholder="Enter address"
//             value={props?.address}
//             onChange={(e) => props?.setAddress(e.target.value)}
//             style={{
//               boxSizing: `border-box`,
//               backgroundColor: `F5F8FA`,
//               border: `none`,
//               width: `100%`,
//               height: `44px`,
//               padding: `11px`,
//               borderRadius: `.375rem`,
//               // boxShadow: `0 2px 6px rgba(0, 0, 0, 0.3)`,
//               fontSize: `14px`,
//               outline: `none`,
//               textOverflow: `ellipses`,
//             }}
//           />
//         </StandaloneSearchBox>
//       </div>
//     </>)
// });

class GoogleSearchBox extends React.Component {
  constructor(props) {
    super(props);
    this.autocompleteInput = React.createRef();
    this.autocomplete = null;
    this.handlePlaceChanged = this.handlePlaceChanged.bind(this);
  }

  componentDidMount() {
    if (window.google.maps) {
      // this.autocomplete = new window.google.maps.places.Autocomplete(this.autocompleteInput.current,
      //   { "types": ["geocode"] });
      this.autocomplete = new window.google.maps.places.Autocomplete(this.autocompleteInput.current);
      this.autocomplete.addListener('place_changed', this.handlePlaceChanged);
    }
  }

  handlePlaceChanged() {
    const place = this.autocomplete.getPlace();
    // this.props.onPlaceLoaded(place);
    this.props.handleAddressCoords({ address: place.formatted_address, lat: place?.geometry?.location.lat(), lng: place?.geometry?.location.lng(), icon: place.icon });
  }

  render() {
    return (
      <div>
        <input
          ref={this.autocompleteInput}
          disabled={this.props.disabled}
          id="autocomplete"
          placeholder={this.props.translate("Enter_address")}
          type="text"
          value={this.props?.address}
          onChange={(e) => this.props?.setAddress(e.target.value)}
          style={{
            boxSizing: `border-box`,
            backgroundColor: `F5F8FA`,
            border: `none`,
            width: `100%`,
            height: `44px`,
            padding: `11px`,
            borderRadius: `.375rem`,
            // boxShadow: `0 2px 6px rgba(0, 0, 0, 0.3)`,
            fontSize: `14px`,
            outline: `none`,
            textOverflow: `ellipses`,
          }}
        />
      </div>
    );
  }
}

export default withTranslation()(GoogleSearchBox);