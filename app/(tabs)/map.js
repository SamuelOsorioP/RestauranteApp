import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
const MAP_HTML = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; overflow: hidden; background: #1A1A2E; }
    #map { width: 100%; height: 100%; }
    .custom-popup .leaflet-popup-content-wrapper {
      background: linear-gradient(135deg, #1A1A2E 0%, #16213E 100%);
      color: #fff; border-radius: 12px; border: 1px solid #FF6B35;
      box-shadow: 0 8px 32px rgba(255,107,53,0.3);
    }
    .custom-popup .leaflet-popup-tip { background: #16213E; border: 1px solid #FF6B35; }
    .custom-popup .leaflet-popup-content { margin: 12px 16px; font-family: sans-serif; }
    .popup-title { font-size: 16px; font-weight: 700; color: #FF6B35; margin-bottom: 6px; }
    .popup-address { font-size: 13px; color: #ccc; margin-bottom: 4px; }
    .popup-hours { font-size: 12px; color: #999; }
    .popup-rating { font-size: 14px; color: #FFD700; margin-top: 6px; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    var lat = 4.7461;
    var lng = -75.9116;
    var map = L.map('map', { zoomControl: true }).setView([lat, lng], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap', maxZoom: 19,
    }).addTo(map);
    var icon = L.divIcon({
      html: '<div style="font-size:32px;text-shadow:0 2px 8px rgba(0,0,0,0.5);">🍽️</div>',
      iconSize: [40, 40], iconAnchor: [20, 40], popupAnchor: [0, -40], className: '',
    });
    var marker = L.marker([lat, lng], { icon: icon }).addTo(map);
    marker.bindPopup(
      '<div class="popup-title">🍽️ Sabor Colombiano</div>' +
      '<div class="popup-address">📍 Cartago, Valle del Cauca</div>' +
      '<div class="popup-hours">🕐 Lun-Sáb: 11:00 AM - 10:00 PM</div>' +
      '<div class="popup-rating">⭐⭐⭐⭐⭐ 4.8/5</div>',
      { className: 'custom-popup', maxWidth: 250 }
    ).openPopup();
    L.circle([lat, lng], {
      color: '#FF6B35', fillColor: '#FF6B35', fillOpacity: 0.1,
      radius: 200, weight: 2, dashArray: '5, 10',
    }).addTo(map);
  </script>
</body>
</html>
`;
export default function MapScreen() {
  const [loading, setLoading] = useState(true);
  const openInMaps = () => {
    const url = 'https://www.openstreetmap.org/?mlat=4.7461&mlon=-75.9116#map=16/4.7461/-75.9116';
    Linking.openURL(url);
  };
  return (
    <View style={styles.container}>
      <View style={styles.infoBar}>
        <View style={styles.infoContent}>
          <Ionicons name="location-sharp" size={20} color="#FF6B35" />
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Sabor Colombiano</Text>
            <Text style={styles.infoAddress}>Cartago, Valle del Cauca, Colombia</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.directionsBtn} onPress={openInMaps}>
          <Ionicons name="navigate" size={18} color="#FFF" />
          <Text style={styles.directionsBtnText}>Ir</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.mapContainer}>
        {loading && Platform.OS !== 'web' && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#FF6B35" />
            <Text style={styles.loadingText}>Cargando mapa...</Text>
          </View>
        )}
        {Platform.OS === 'web' ? (
          <iframe
            srcDoc={MAP_HTML}
            style={{ width: '100%', height: '100%', border: 0 }}
            title="Mapa del Restaurante"
          />
        ) : (
          <WebView
            source={{ html: MAP_HTML }}
            style={styles.webview}
            onLoadEnd={() => setLoading(false)}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={false}
            scrollEnabled={false}
          />
        )}
      </View>
      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Ionicons name="time-outline" size={18} color="#FF6B35" />
          <Text style={styles.detailText}>Lun - Sáb: 11:00 AM - 10:00 PM</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="call-outline" size={18} color="#FF6B35" />
          <Text style={styles.detailText}>+57 315 511 0061</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="star" size={18} color="#FFD700" />
          <Text style={styles.detailText}>4.8/5 - Excelente</Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E',
  },
  infoBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#16213E',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#0F3460',
  },
  infoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  infoAddress: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  directionsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  directionsBtnText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  webview: {
    flex: 1,
    backgroundColor: '#1A1A2E',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    zIndex: 10,
  },
  loadingText: {
    color: '#888',
    marginTop: 12,
    fontSize: 14,
  },
  detailsContainer: {
    backgroundColor: '#16213E',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#0F3460',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailText: {
    color: '#CCCCCC',
    fontSize: 14,
  },
});
