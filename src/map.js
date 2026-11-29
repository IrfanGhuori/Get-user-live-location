/*!
 * jQuery Live Location Plugin
 * Version: 2.0.0
 * Author: Irfan Ghuori
 */
import countryRecords from "./ult.json";

let currentLat = null,
    currentLng = null;

function setMapsLink() {
    const t = document.getElementById("googleMapsAnchor");
    if (t)
        return null === currentLat || null === currentLng ? ((t.href = "#"), void (t.style.display = "none")) : void 0;
}
async function showPosition(t) {
    (currentLat = t.coords.latitude),
        (currentLng = t.coords.longitude),
        document.querySelectorAll("input").forEach((t) => {
            t.style.color = "#666";
        });
    try {
        const t = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${currentLat}&lon=${currentLng}&zoom=18&addressdetails=1`,
            { headers: { Accept: "application/json" } }
        );
        if (!t.ok) throw new Error("Failed to get address");
        
        const e = await t.json(),
            o = e.address || {},
            countryCode = String(o.country_code || "").toUpperCase(),
            countryDetails = countryRecords.find(
                (country) => String(country.code || "").toUpperCase() === countryCode
            ),
            n = o.country || "",
            r = o.state || "",
            s = o.city || o.town || o.village || o.municipality || "",
            i = o.suburb || o.neighbourhood || o.quarter || o.city_district || "",
            a = o.postcode || "",
            c = e.display_name || "",
            phoneCode = countryDetails?.alternate_dial_code || countryDetails?.dial_code || "",
            timezone =
                countryDetails?.timezone || Object.keys(countryDetails?.timezones || {})[0] || "",
            l = document.getElementById("location");
        l &&
            (l.innerHTML = `\n            <strong>Location</strong><br>\n            Country: ${n}<br>\n            State: ${r}<br>\n            City: ${s}<br>\n            Area: ${i}<br>\n            Postcode: ${a}<br>\n            Address: ${c}`);
        const u = (t, e) => {
            const o = document.getElementById(t);
            o && !o.value.trim() && (o.value = e);
        };

        u("country", n),
            u("state", r),
            u("city", s),
            u("area", i),
            u("postcode", a),
            u("address", c),
            u("latitude", currentLat),
            u("longitude", currentLng),
            u("phonecode", phoneCode),
            u("timezone", timezone);

        const phoneCodeInput = document.getElementById("phonecode");
        if (phoneCodeInput) {
            phoneCodeInput.style.backgroundImage = countryDetails?.image
                ? `url("${countryDetails.image}")`
                : "none";
        }

        const d = document.getElementById("status");
        d && (d.textContent = "Location loaded successfully. Use the link below to open Google Maps."),
            (function () {
                const t = document.getElementById("googleMapsAnchor");
                if (!t) return;
                if (null === currentLat || null === currentLng) return (t.href = "#"), void (t.style.display = "none");
                const e = `https://www.google.com/maps?q=${c}}`;
                (t.href = e), (t.style.display = "inline-block");
            })();
    } catch (t) {
        console.error("Reverse geocoding error:", t);
        const e = document.getElementById("status");
        e && (e.textContent = "Unable to resolve address details.");
    }
}
function showError(t) {
    const e = document.getElementById("status");
    switch (t.code) {
        case t.PERMISSION_DENIED:
            console.log("User denied location permission."), e && (e.textContent = "Location permission denied.");
            break;
        case t.POSITION_UNAVAILABLE:
            console.log("Location information is unavailable."),
                e && (e.textContent = "Location information unavailable.");
            break;
        case t.TIMEOUT:
            console.log("Location request timed out."), e && (e.textContent = "Location request timed out.");
            break;
        default:
            console.log("An unknown location error occurred."),
                e && (e.textContent = "An unknown location error occurred.");
    }
}
function requestLocationAndPrepareMaps() {
    const t = document.getElementById("status");
    return null !== currentLat && null !== currentLng
        ? (t && (t.textContent = "Location already available. Click the map link below."), void setMapsLink())
        : (t && (t.textContent = "Requesting current location..."),
          navigator.geolocation
              ? void navigator.geolocation.getCurrentPosition(
                    (t) => {
                        showPosition(t);
                    },
                    (t) => {
                        showError(t);
                    },
                    { enableHighAccuracy: !0, timeout: 1e4, maximumAge: 0 }
                )
              : (console.log("Geolocation is not supported by this browser."),
                void (t && (t.textContent = "Geolocation is not supported by this browser."))));
}
document.addEventListener("DOMContentLoaded", () => {
    const t = document.getElementById("openGoogleMaps");
    if (
        (t && ((t.disabled = !1), t.addEventListener("click", requestLocationAndPrepareMaps)),
        setMapsLink(),
        navigator.geolocation)
    )
        navigator.geolocation.getCurrentPosition(showPosition, showError, {
            enableHighAccuracy: !0,
            timeout: 1e4,
            maximumAge: 0,
        });
    else {
        console.log("Geolocation is not supported by this browser.");
        const t = document.getElementById("status");
        t && (t.textContent = "Geolocation is not supported by this browser.");
    }
});
