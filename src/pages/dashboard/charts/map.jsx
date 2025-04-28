import React, { useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import 'leaflet.markercluster';
import { Card, listItemButtonClasses } from '@mui/material';
import { useThemeConfig } from '../../../context/theme-provider';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { renderToStaticMarkup } from 'react-dom/server';

const markersData = [
  { lat: 37.7749, lng: -122.4194 },
  { lat: 40.7128, lng: -74.006 },
  { lat: -33.8688, lng: 151.2093 },
  { lat: 48.8566, lng: 2.3522 },
  { lat: -12.0464, lng: -77.0428 },
  { lat: -34.6037, lng: -58.3816 },
  // Duplicate markers for clustering
  ...Array(20).fill({ lat: -34.6037, lng: -58.3816 }),
  ...Array(10).fill({ lat: -12.0464, lng: -77.0428 }),
  ...Array(8).fill({ lat: 48.8566, lng: 2.3522 })
];

const Markers = () => {
  const map = useMap();

  useEffect(() => {
    const markerClusterGroup = L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 40,
      iconCreateFunction: (cluster) => {
        return L.divIcon({
          html: `<div class="custom-cluster">${cluster.getChildCount()}</div>`,
          className: 'marker-cluster-custom',
          iconSize: L.point(40, 40, true)
        });
      }
    });

    const iconHtml = `<div>
  ${renderToStaticMarkup(<LocationOnIcon className="map-location-icon" />)}
</div>`;

    const customIcon = L.divIcon({
      html: iconHtml,
      className: '', // prevent default styles
      iconSize: [24, 24],
      iconAnchor: [12, 24]
    });

    markersData.forEach((position) => {
      const marker = L.marker([position.lat, position.lng], { icon: customIcon });
      markerClusterGroup.addLayer(marker);
    });

    map.addLayer(markerClusterGroup);
    return () => {
      map.removeLayer(markerClusterGroup);
    };
  }, [map]);

  return null;
};

const AssetGeoMap = () => {
  const { state } = useThemeConfig();
  const isDarkMode = state.mode === 'dark';

  const tileUrl = isDarkMode
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
  return (
    <div style={{ height: '100%', width: '100%', borderRadius: '8px', overflow: 'hidden', position: 'relative', zIndex: 0 }}>
      <Card
        className="dashboard-card"
        variant="outlined"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderRadius: '8px',
          boxShadow: 3,
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          position: 'relative',
          zIndex: 0
        }}
      >
        <MapContainer center={[10, 0]} zoom={2} scrollWheelZoom={true} attributionControl={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer url={tileUrl} attribution='&copy; <a href="https://carto.com/">CARTO</a>' />
          <Markers />
        </MapContainer>
      </Card>
    </div>
  );
};

export default AssetGeoMap;
