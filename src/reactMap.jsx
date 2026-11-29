/*!
 * jQuery Live Location Plugin
 * Version: 2.0.0
 * Author: Irfan Ghuori
 */
import React, { useEffect, useState } from 'react';
import countryRecords from './ult.json';

const initialLocation = {
  country: '',
  state: '',
  city: '',
  area: '',
  postcode: '',
  address: '',
  latitude: '',
  longitude: '',
  phonecode: '',
  timezone: '',
  flagImage: '',
};

function ReactLiveLocation() {
  const [location, setLocation] = useState(initialLocation);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!navigator.geolocation) {
      setMessage('Geolocation is not supported by this browser.');
      return;
    }

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`,
            {
              headers: {
                Accept: 'application/json',
              },
            }
          );

          if (!response.ok) {
            throw new Error('Failed to get address');
          }

          const data = await response.json();
          const address = data.address || {};
          const countryCode = String(address.country_code || '').toUpperCase();
          const countryDetails = countryRecords.find(
            (country) => String(country.code || '').toUpperCase() === countryCode
          );

          setLocation({
            country: address.country || countryDetails?.name || '',
            state: address.state || '',
            city: address.city || address.town || address.village || address.municipality || '',
            area: address.suburb || address.neighbourhood || address.quarter || address.city_district || '',
            postcode: address.postcode || '',
            address: data.display_name || '',
            latitude: lat.toString(),
            longitude: lon.toString(),
            phonecode: countryDetails?.alternate_dial_code || countryDetails?.dial_code || '',
            timezone:
              countryDetails?.timezone || Object.keys(countryDetails?.timezones || {})[0] || '',
            flagImage: countryDetails?.image || '',
          });
        } catch (error) {
          console.error('Reverse geocoding error:', error);
          setMessage('Unable to fetch address details.');
        }
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setMessage('User denied location permission.');
            break;
          case error.POSITION_UNAVAILABLE:
            setMessage('Location information is unavailable.');
            break;
          case error.TIMEOUT:
            setMessage('Location request timed out.');
            break;
          default:
            setMessage('An unknown location error occurred.');
        }
      },
      options
    );
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setLocation((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div style={{ maxWidth: '480px', margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Get User Live Location in React</h1>

      {message && <p style={{ color: 'red' }}>{message}</p>}

      <div style={{ marginBottom: '16px', padding: '12px', border: '1px solid #ddd' }}>
        <strong>Location</strong>
        <br />
        Country: {location.country || '—'}
        <br />
        State: {location.state || '—'}
        <br />
        City: {location.city || '—'}
        <br />
        Area: {location.area || '—'}
        <br />
        Postcode: {location.postcode || '—'}
        <br />
        Address: {location.address || '—'}
      </div>

      <form>
        <div style={{ marginBottom: '8px' }}>
          <input type="text" name="country" value={location.country} onChange={handleChange} placeholder="Country" style={{ width: '100%', padding: '8px' }} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <input type="text" name="state" value={location.state} onChange={handleChange} placeholder="State" style={{ width: '100%', padding: '8px' }} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <input type="text" name="city" value={location.city} onChange={handleChange} placeholder="City" style={{ width: '100%', padding: '8px' }} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <input type="text" name="area" value={location.area} onChange={handleChange} placeholder="Area" style={{ width: '100%', padding: '8px' }} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <input type="text" name="postcode" value={location.postcode} onChange={handleChange} placeholder="Postcode" style={{ width: '100%', padding: '8px' }} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <input type="text" name="address" value={location.address} onChange={handleChange} placeholder="Full Address" style={{ width: '100%', padding: '8px' }} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <input type="text" name="latitude" value={location.latitude} onChange={handleChange} placeholder="Latitude" style={{ width: '100%', padding: '8px' }} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <input type="text" name="longitude" value={location.longitude} onChange={handleChange} placeholder="Longitude" style={{ width: '100%', padding: '8px' }} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <input
            type="text"
            name="phonecode"
            value={location.phonecode}
            onChange={handleChange}
            placeholder="Alternate dial code"
            style={{
              width: '100%',
              padding: '8px 8px 8px 40px',
              backgroundImage: location.flagImage ? `url("${location.flagImage}")` : 'none',
              backgroundPosition: '8px center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '24px auto',
            }}
          />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <input type="text" name="timezone" value={location.timezone} onChange={handleChange} placeholder="Timezone" style={{ width: '100%', padding: '8px' }} />
        </div>
      </form>
    </div>
  );
}

export default ReactLiveLocation;
