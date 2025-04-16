import React, { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
  Marker,
} from "react-simple-maps";
import {
  Card,
  CardHeader,
  IconButton,
  Box,
  Button,
  Stack,
} from "@mui/material";
import { MdZoomOutMap } from "react-icons/md"; // Reset zoom icon
import { AiOutlineZoomIn, AiOutlineZoomOut } from "react-icons/ai"; // Zoom in/out icons

// Import the TopoJSON world map data file
import worldMapData from "./world-110m.json";

// Example markers data. Adjust the coordinates and values as needed.
const markersData = [
  { id: 1, name: "USA",     coordinates: [-100, 40], count: 10 },
  { id: 2, name: "Brazil",  coordinates: [-51, -10], count: 35 },
  { id: 3, name: "Germany", coordinates: [10, 51],   count: 8 },
];

export default function AssetsMap() {
  // Manage map view: center coordinates and zoom level.
  const [position, setPosition] = useState({ coordinates: [0, 0], zoom: 1 });

  // Handler to reset the map zoom and center
  const handleResetZoom = () => {
    setPosition({ coordinates: [0, 0], zoom: 1 });
  };

  // Handler for zooming: pass a multiplier > 1 to zoom in, < 1 to zoom out
  const handleZoom = (multiplier) => {
    setPosition((prev) => ({
      ...prev,
      zoom: Math.max(1, prev.zoom * multiplier),
    }));
  };

  return (
    <Card sx={{ width: "100%", height: "500px", position: "relative" }}>
      <CardHeader
        title="Assets Geolocation"
        // Use a Stack to group multiple action buttons
        action={
          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton
              onClick={() => handleZoom(1.2)}
              size="large"
              aria-label="Zoom In"
            >
              <AiOutlineZoomIn size={20} />
            </IconButton>
            <IconButton
              onClick={() => handleZoom(0.8)}
              size="large"
              aria-label="Zoom Out"
            >
              <AiOutlineZoomOut size={20} />
            </IconButton>
            <Button
              variant="text"
              onClick={handleResetZoom}
              startIcon={<MdZoomOutMap size={20} />}
            >
              Reset zoom
            </Button>
          </Stack>
        }
      />
      <Box sx={{ height: "100%", width: "100%", position: "relative" }}>
        <ComposableMap projectionConfig={{ scale: 150 }}>
          <ZoomableGroup
            center={position.coordinates}
            zoom={position.zoom}
            onMoveEnd={(newPosition) => {
              // newPosition contains the updated center and zoom properties
              setPosition({
                coordinates: newPosition.coordinates,
                zoom: newPosition.zoom,
              });
            }}
          >
            <Geographies geography={worldMapData}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    style={{
                      default: { fill: "#E0E0E0", outline: "none" },
                      hover:   { fill: "#CFD8DC", outline: "none" },
                      pressed: { fill: "#B0BEC5", outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>

            {markersData.map((marker) => (
              <Marker key={marker.id} coordinates={marker.coordinates}>
                <circle
                  r={15}
                  fill="#C7AEFF"
                  stroke="#9370DB"
                  strokeWidth={2}
                />
                <text
                  textAnchor="middle"
                  fill="#fff"
                  style={{ fontWeight: "bold", pointerEvents: "none" }}
                  fontSize={10}
                  dy={4}
                >
                  {marker.count}
                </text>
              </Marker>
            ))}
          </ZoomableGroup>
        </ComposableMap>
      </Box>
    </Card>
  );
}
