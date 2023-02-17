export default className GeoJsonModel {
  constructor(feature) {
    this.type = "FeatureCollection";
    this.features = [feature];
  }

  getId() {
    return this.features[0].id;
  }

  getData() {
    return this.features[0];
  }
}