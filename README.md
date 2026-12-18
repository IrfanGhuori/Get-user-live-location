![Alt text](/img/image-2.png)

# 📍 Browser Location to Form Inputs

A lightweight browser location utility that gets the user's current position, reverse geocodes it through **OpenStreetMap Nominatim**, fills address details into HTML form fields, and exposes a live **Google Maps** link for the detected location.

## ✨ Features

* 📍 Detect the user's current GPS coordinates
* 🌎 Convert coordinates into address fields using Nominatim
* 🏠 Fill form inputs for country, state, city, area, postcode, and full address
* 🌐 Store latitude and longitude values alongside the address
* 🏳️ Match Nominatim's country code with `src/ult.json` to show the flag, timezone, and alternate dial code
* 🔗 Generate a Google Maps link for the current location
* 🔑 No API key required for Nominatim reverse geocoding
* 💻 Pure JavaScript — no framework required
* 🔗 Includes a button that generates a Google Maps link for the current location

## 📦 Install and Run

Install dependencies and start the Vite development server:

```bash
npm i get-user-live-location
npm install
npm run dev
```

Open the default page for the JavaScript demo, or visit `/react.html` for the React demo. Do not open the HTML files directly; browser geolocation requires a secure context such as `localhost`.

Create and preview a production build with:

```bash
npm run build
npm run preview
```

## 🚀 Demo

The script uses the browser's built-in Geolocation API:

```javascript
navigator.geolocation.getCurrentPosition()
```

The coordinates are then sent to OpenStreetMap Nominatim:

```text
https://nominatim.openstreetmap.org/reverse
```

The returned address is automatically inserted into the form.
The returned `country_code` is also matched with `src/ult.json` to fill the country's alternate dial code and timezone.

The page also includes a Google Maps link that uses the detected latitude and longitude to open the user's current position in Google Maps.

## 📂 Project Structure

```text
location-form/
│
├── index.html
├── react.html
├── package.json
├── vite.config.js
├── src/
│   ├── map.js
│   ├── main.jsx
│   ├── ult.json
│   ├── reactMap.jsx
│   └── ReactAppExample.jsx
└── README.md
```

## 🛠️ How It Works

The process is simple:

```text
User opens website
        ↓
Browser requests location permission
        ↓
Browser returns latitude & longitude
        ↓
Coordinates are sent to Nominatim
        ↓
Nominatim returns address information
        ↓
JavaScript fills the form inputs
```

## 💻 Example Form

```html
<form id="locationForm">

    <div><input type="text" id="country" name="country" placeholder="Country"></div>

    <div><input type="text" id="state" name="state" placeholder="State"></div>

    <div><input type="text" id="city" name="city" placeholder="City"></div>

    <div><input type="text" id="area" name="area" placeholder="Area"></div>

    <div><input type="text" id="postcode" name="postcode" placeholder="Postcode"></div>

    <div><input type="text" id="address" name="address" placeholder="Full Address"></div>

    <div><input type="text" id="latitude" name="latitude" placeholder="Latitude"></div>

    <div><input type="text" id="longitude" name="longitude" placeholder="Longitude"></div>

    <div><input type="text" id="phonecode" name="phonecode" placeholder="Alternate dial code"></div>

    <div><input type="text" id="timezone" name="timezone" placeholder="Timezone"></div>

    <button type="submit">Submit</button>

</form>
```

## ⚛️ React Tutorial

The React example uses the same geolocation and reverse-geocoding flow, and imports country metadata directly from `src/ult.json`. The country record is matched by its two-letter `code`; its flag appears in the phone-code input, and its timezone and alternate dial code are shown in their respective fields.

- [src/reactMap.jsx](src/reactMap.jsx) — the React component that requests the user's location and fills the form-like fields
- [src/ReactAppExample.jsx](src/ReactAppExample.jsx) — a simple example export for rendering the component

The Vite entry point in `src/main.jsx` renders `src/ReactAppExample.jsx` on `react.html`. Start Vite with `npm run dev`, then open `http://localhost:5173/react.html`.

## If you want to save the location in Laravel
Since you're using Laravel, you can send the coordinates/address to your Laravel controller with AJAX:

```JavaScript

fetch("/save-location", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content
    },
    body: JSON.stringify({
        latitude: lat,
        longitude: lon,
        country: country,
        state: state,
        city: city,
        area: area,
        address: fullAddress
    })
})
.then(response => response.json())
.then(data => {
    console.log(data);
});
```



## 🔐 Browser Permissions

The browser will ask the user for permission to access their location.

The user must select:

**Allow Location Access**

Geolocation generally requires a secure environment.



## 🌐 API

This project uses **OpenStreetMap Nominatim** for reverse geocoding.

Nominatim converts:

```text
Latitude + Longitude
```

into:

```text
Country
State
City
Area
Postcode
Full Address
```

For production applications, review the Nominatim usage policy and avoid sending excessive automated requests.

## ⚠️ Important Notes

### Location accuracy

GPS accuracy depends on the user's:

* Device
* GPS availability
* Wi-Fi/network
* Browser
* Operating system
* Indoor/outdoor environment

The returned address may sometimes represent a nearby locality rather than the user's exact address.

### Privacy

Location data is sensitive information. Only request location when it is necessary, clearly explain why it is being requested, and avoid storing it unless the user understands and agrees.

## 🔧 Customization

You can easily change the form field IDs:

```javascript
document.getElementById("city").value = city;
```

For example:

```javascript
document.getElementById("user_city").value = city;
```

You can also add additional fields such as:

```javascript
address.road
address.house_number
address.postcode
address.country_code
```

## 🧩 Laravel Integration

This project can also be integrated with Laravel.

You can submit the detected information:

```text
latitude
longitude
country
state
city
area
postcode
address
```

to a Laravel controller and store it in your database.

Example database fields:

```text
id
user_id
latitude
longitude
country
state
city
area
postcode
address
created_at
updated_at
```

## 📄 License

This project is free to use and modify for personal and commercial projects.

## ⭐ Contributing

Contributions, improvements, and bug reports are welcome.

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Commit your changes
5. Open a Pull Request

---

### 👨‍💻 Built With

* HTML5
* JavaScript
* Browser Geolocation API
* OpenStreetMap Nominatim API

If this project helped you, consider giving the repository a ⭐.
--
<a href="https://www.buymeacoffee.com/irfanghuori" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>
