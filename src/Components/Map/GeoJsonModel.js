export default class GeoJsonModel {
    constructor(features) {
      this.type = "FeatureCollection";
      this.features = features;
    }
  
    getId() {
      return this.features[0].id;
    }
  }
  