import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';

// Validate Mapbox API token with safer error handling
const mapboxToken = import.meta.env.VITE_MAPBOX_API;
if (!mapboxToken) {
  console.error('Missing VITE_MAPBOX_API environment variable');
} else {
  mapboxgl.accessToken = mapboxToken;
}

const TaskMap = ({ tasks = [] }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;

        map.current = new mapboxgl.Map({
          container: mapContainer.current,
          style: 'mapbox://styles/mapbox/dark-v10',
          center: [longitude, latitude],
          zoom: 10,
        });

        tasks.forEach((task) => {
          if (task.latitude && task.longitude) {
            new mapboxgl.Marker()
              .setLngLat([parseFloat(task.longitude), parseFloat(task.latitude)])
              .setPopup(new mapboxgl.Popup().setText(task.title))
              .addTo(map.current);
          }
        });
      },
      (error) => {
        console.error('Geolocation error:', error);
        // Fallback to default location (New York City) if geolocation fails
        map.current = new mapboxgl.Map({
          container: mapContainer.current,
          style: 'mapbox://styles/mapbox/dark-v10',
          center: [-74.0060, 40.7128], // NYC coordinates
          zoom: 10,
        });

        tasks.forEach((task) => {
          if (task.latitude && task.longitude) {
            new mapboxgl.Marker()
              .setLngLat([parseFloat(task.longitude), parseFloat(task.latitude)])
              .setPopup(new mapboxgl.Popup().setText(task.title))
              .addTo(map.current);
          }
        });
      }
    );

    return () => { 
      if (map.current) map.current.remove(); 
    }; // prevent leaks
  }, [tasks]);

  return (
    <div ref={mapContainer} className="w-full h-[500px] rounded-lg overflow-hidden" />
  );
};

export default TaskMap;
