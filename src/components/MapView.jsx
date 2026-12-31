import { useEffect, useRef } from 'react';
import * as mapboxgl from 'mapbox-gl/esm';
import 'mapbox-gl/dist/mapbox-gl.css';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';

const VIETNAM_CENTER = [107.8, 13.4]; // [longitude, latitude]

function getStyleUrl(theme) {
  return theme === 'dark'
    ? 'mapbox://styles/mapbox/navigation-night-v1'
    : 'mapbox://styles/mapbox/streets-v12';
}

function MapView({
  onLocationChange,
  posts = [],
  selectedLocation = null,
  focusLocation = null,
  onSelectPost,
  theme = 'dark',
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const postMarkersRef = useRef([]);
  const callbackRef = useRef(onLocationChange);
  const selectPostRef = useRef(onSelectPost);
  const currentStyleRef = useRef(getStyleUrl(theme));
  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    selectPostRef.current = onSelectPost;
  }, [onSelectPost]);

  useEffect(() => {
    if (!token || !containerRef.current) return;

    const initialStyle = getStyleUrl(theme);
    currentStyleRef.current = initialStyle;

    const map = new mapboxgl.Map({
      accessToken: token,
      container: containerRef.current,
      style: initialStyle,
      center: VIETNAM_CENTER,
      zoom: 5.5,
    });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl());

    const marker = new mapboxgl.Marker({ color: '#e63946' });
    markerRef.current = marker;

    const geocoder = new MapboxGeocoder({
      accessToken: token,
      mapboxgl,
      marker: false,
      placeholder: 'Tìm địa điểm...',
    });
    map.addControl(geocoder, 'top-left');

    function handleGeocodeResult(event) {
      const [lng, lat] = event.result.center;
      const placeName = event.result.place_name || event.result.text || '';
      marker.setLngLat([lng, lat]).addTo(map);
      callbackRef.current?.({ lng, lat, name: placeName });
    }
    geocoder.on('result', handleGeocodeResult);

    function selectPoint(event) {
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]).addTo(map);
      callbackRef.current?.({ lng, lat });
    }
    map.on('click', selectPoint);

    return () => {
      geocoder.off('result', handleGeocodeResult);
      map.off('click', selectPoint);
      marker.remove();
      postMarkersRef.current.forEach((postMarker) => postMarker.remove());
      postMarkersRef.current = [];
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [token]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const map = mapRef.current;
    const nextStyle = getStyleUrl(theme);
    if (!map || currentStyleRef.current === nextStyle) return;
    currentStyleRef.current = nextStyle;
    map.setStyle(nextStyle);
  }, [theme]);

  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker || !selectedLocation) return;
    const lng = Number(selectedLocation.lng);
    const lat = Number(selectedLocation.lat);
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;
    marker.setLngLat([lng, lat]).addTo(map);
    map.easeTo({ center: [lng, lat], zoom: Math.max(map.getZoom(), 11), duration: 450 });
  }, [selectedLocation]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focusLocation) return;
    const lng = Number(focusLocation.lng);
    const lat = Number(focusLocation.lat);
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;
    map.easeTo({ center: [lng, lat], zoom: 12, duration: 500 });
  }, [focusLocation]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    postMarkersRef.current.forEach((marker) => marker.remove());
    postMarkersRef.current = [];

    const locatedPosts = posts.filter((post) => {
      const location = post.location;
      return (
        location &&
        typeof location === 'object' &&
        Number.isFinite(Number(location.lng)) &&
        Number.isFinite(Number(location.lat))
      );
    });

    const bounds = new mapboxgl.LngLatBounds();
    locatedPosts.forEach((post) => {
      const lng = Number(post.location.lng);
      const lat = Number(post.location.lat);
      const hasPhoto = post.mediaType === 'image' && post.imageUrl;

      const markerElement = document.createElement('button');
      markerElement.type = 'button';
      markerElement.className = hasPhoto
        ? 'map-post-marker'
        : 'map-post-marker map-post-marker-circle';
      markerElement.setAttribute(
        'aria-label',
        `Xem bài đăng của ${post.author || 'người dùng'}`
      );

      const image = document.createElement('img');
      image.src = hasPhoto ? post.imageUrl : post.avatar || '';
      image.alt = post.author || '';
      image.loading = 'lazy';
      markerElement.appendChild(image);

      if (hasPhoto && post.avatar) {
        const avatar = document.createElement('img');
        avatar.className = 'map-post-marker-avatar';
        avatar.src = post.avatar;
        avatar.alt = '';
        markerElement.appendChild(avatar);
      }

      const popupContent = document.createElement('article');
      popupContent.className = 'map-post-popup';

      if (hasPhoto) {
        const thumb = document.createElement('img');
        thumb.className = 'map-popup-thumb';
        thumb.src = post.imageUrl;
        thumb.alt = post.content || '';
        popupContent.appendChild(thumb);
      }

      const title = document.createElement('strong');
      title.textContent = post.author || 'Người dùng';
      popupContent.appendChild(title);

      if (post.locationName && typeof post.locationName === 'string') {
        const place = document.createElement('small');
        place.textContent = `📍 ${post.locationName}`;
        popupContent.appendChild(place);
      }

      const caption = document.createElement('p');
      const rawText = post.content || '';
      caption.textContent = rawText.length > 80 ? `${rawText.slice(0, 80)}...` : rawText;
      popupContent.appendChild(caption);

      if (selectPostRef.current) {
        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'map-popup-btn';
        openBtn.textContent = 'Xem bài viết';
        openBtn.addEventListener('click', () => {
          selectPostRef.current?.(post.id);
        });
        popupContent.appendChild(openBtn);
      }

      const popup = new mapboxgl.Popup({ offset: 26, maxWidth: '250px' }).setDOMContent(
        popupContent
      );
      const postMarker = new mapboxgl.Marker({ element: markerElement, anchor: 'bottom' })
        .setLngLat([lng, lat])
        .setPopup(popup)
        .addTo(map);
      postMarkersRef.current.push(postMarker);
      bounds.extend([lng, lat]);
    });

    if (!focusLocation && !selectedLocation) {
      if (locatedPosts.length === 1) {
        map.easeTo({
          center: [
            Number(locatedPosts[0].location.lng),
            Number(locatedPosts[0].location.lat),
          ],
          zoom: 11,
        });
      } else if (locatedPosts.length > 1) {
        map.fitBounds(bounds, { padding: 64, maxZoom: 11, duration: 450 });
      }
    }
  }, [posts, token, focusLocation, selectedLocation]);

  if (!token) {
    return (
      <p className="map-token-alert" role="alert">
        Chưa cấu hình VITE_MAPBOX_TOKEN trong file .env.local.
      </p>
    );
  }

  return (
    <div
      ref={containerRef}
      className="map-container"
      aria-label="Bản đồ chọn vị trí"
    />
  );
}

export default MapView;
