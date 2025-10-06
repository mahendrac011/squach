'use client';

import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Circle } from 'react-leaflet';
import { Form, InputGroup, Button } from 'react-bootstrap';
import { FaCrosshairs } from 'react-icons/fa';
import 'leaflet/dist/leaflet.css';

const LocationRadiusPicker = () => {
  const [radius, setRadius] = useState(10000); // in meters
  const [center, setCenter] = useState<[number, number]>([13.0827, 80.2707]); // Default to Chennai
  const [location, setLocation] = useState('');

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRadius(parseInt(e.target.value));
  };

  const detectLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      setCenter([position.coords.latitude, position.coords.longitude]);
    });
  };

  return (
    <div className="">
          <Form.Label>Ads Visibility Location & Radius</Form.Label>
    <div className='p-3 rounded bg-white shadow-sm'>

      <div className="rounded overflow-hidden border mb-3" style={{ height: '300px' }}>
        <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution="© OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {/* <Marker position={center} /> */}
          <Circle center={center} radius={radius} pathOptions={{ color: 'purple', fillOpacity: 0.1 }} />
        </MapContainer>
      </div>

      <InputGroup className="mb-3">
        <Form.Control
          placeholder="Search Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <Button variant="outline-secondary" className=' bg-transparent text-black border-0 d-flex align-items-center gap-1 bg-border' onClick={detectLocation}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.375 2.525V1.25H10.625V2.525C12.3924 2.67255 14.0502 3.44164 15.3043 4.6957C16.5584 5.94975 17.3274 7.60764 17.475 9.375H18.75V10.625H17.475C17.3274 12.3924 16.5584 14.0502 15.3043 15.3043C14.0502 16.5584 12.3924 17.3274 10.625 17.475V18.75H9.375V17.475C7.60764 17.3274 5.94975 16.5584 4.6957 15.3043C3.44164 14.0502 2.67255 12.3924 2.525 10.625H1.25V9.375H2.525C2.67255 7.60764 3.44164 5.94975 4.6957 4.6957C5.94975 3.44164 7.60764 2.67255 9.375 2.525ZM9.375 3.78125C7.94051 3.92541 6.59996 4.56106 5.58051 5.58051C4.56106 6.59996 3.92541 7.94051 3.78125 9.375H5V10.625H3.78125C3.92541 12.0595 4.56106 13.4 5.58051 14.4195C6.59996 15.4389 7.94051 16.0746 9.375 16.2188V15H10.625V16.2188C12.0595 16.0746 13.4 15.4389 14.4195 14.4195C15.4389 13.4 16.0746 12.0595 16.2188 10.625H15V9.375H16.2188C16.0746 7.94051 15.4389 6.59996 14.4195 5.58051C13.4 4.56106 12.0595 3.92541 10.625 3.78125V5H9.375V3.78125Z" fill="#B0B0B0"/><path d="M7.5 10C7.5 9.33696 7.76339 8.70107 8.23223 8.23223C8.70107 7.76339 9.33696 7.5 10 7.5C10.663 7.5 11.2989 7.76339 11.7678 8.23223C12.2366 8.70107 12.5 9.33696 12.5 10C12.5 10.663 12.2366 11.2989 11.7678 11.7678C11.2989 12.2366 10.663 12.5 10 12.5C9.33696 12.5 8.70107 12.2366 8.23223 11.7678C7.76339 11.2989 7.5 10.663 7.5 10Z" fill="#B0B0B0"/></svg>
           <span>Detect</span>
        </Button>
      </InputGroup>

      <div className="d-flex flex-column range-location-slider">
        <Form.Range
          min={10000}
          max={60000}
          step={10000}
          value={radius}
          onChange={handleSliderChange}
          className="mb-2"
        />
        <div className="d-flex justify-content-between px-1 small text-muted">
          <span>10KM</span>
          <span>20KM</span>
          <span>30KM</span>
          <span>40KM</span>
          <span>50KM</span>
          <span>60KM</span>
        </div>
      </div>
    </div>
    </div>
  );
};

export default LocationRadiusPicker;
