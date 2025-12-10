import { useState } from 'react';

export function useGeocoding() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const geocodeAddress = async (address) => {
    if (!address || address.length < 3) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${import.meta.env.VITE_MAPBOX_TOKEN}&limit=5`
      );
      const data = await response.json();
      
      if (data.features) {
        setSuggestions(
          data.features.map(feature => ({
            id: feature.id,
            name: feature.place_name,
            latitude: feature.center[1],
            longitude: feature.center[0],
          }))
        );
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const selectAddress = (suggestion) => {
    setSuggestions([]);
    return {
      latitude: suggestion.latitude,
      longitude: suggestion.longitude,
      address: suggestion.name,
    };
  };

  return { suggestions, loading, geocodeAddress, selectAddress };
}