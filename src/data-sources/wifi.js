export default {
  id: 'wifi',
  type: 'http-get',
  // dependent: 'agoToken',
  resettable: false,
  url: 'https://api-prod.phila.gov/databridge-api/v1/get',
  options: {
    params: {
      table: 'free_city_wifi_locations',
      // set from .env.local for local dev and from a GitHub secret in the deploy workflows
      client_id: import.meta.env.VITE_GATEWAY_CLIENT_ID,
    },
    success: function(data, dependent) {
      // the gateway nests the features one level down; pinboard reads them from data.features
      data.features = data.data.features.filter(function(feature) {
        return feature.geometry && feature.properties && feature.properties.verizon_inet_fiber === 'Y' ||
        feature.geometry && feature.properties && feature.properties.program_type_to_display === 'Libraries';
      });

    },
  },
};
