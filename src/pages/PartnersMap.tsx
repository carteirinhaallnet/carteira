import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import Layout from '../components/Layout';

// Fix for default marker icons in Leaflet with React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const PartnersMap: React.FC = () => {
  const navigate = useNavigate();

  const partners = [
    { id: 1, name: 'Droga Raia', pos: [-23.5505, -46.6333] as [number, number], category: 'Farmácia' },
    { id: 2, name: 'Cinemark', pos: [-23.5555, -46.6400] as [number, number], category: 'Lazer' },
    { id: 3, name: 'Burger King', pos: [-23.5480, -46.6360] as [number, number], category: 'Alimentação' },
  ];

  return (
    <Layout
      title="Mapa de Parceiros"
      showBackButton
      showBottomNav={false}
    >
      <div className="flex-1 relative min-h-[500px]">
        <MapContainer
          center={[-23.5505, -46.6333]}
          zoom={15}
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {partners.map(partner => (
            <Marker key={partner.id} position={partner.pos}>
              <Popup>
                <div className="p-2 text-left">
                  <p className="font-bold text-gray-900">{partner.name}</p>
                  <p className="text-xs text-gray-500">{partner.category}</p>
                  <button
                    onClick={() => navigate(`/benefit-details/${partner.id}`)}
                    className="mt-2 text-xs font-bold text-primary-blue"
                  >
                    Ver Detalhes
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Floating Category Filters */}
        <div className="absolute top-4 left-0 right-0 z-[1000] flex justify-center px-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-white/20">
            <button className="bg-primary-blue text-white px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap">Todos</button>
            <button className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border border-gray-100 dark:border-gray-700">Farmácia</button>
            <button className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border border-gray-100 dark:border-gray-700">Saúde</button>
            <button className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border border-gray-100 dark:border-gray-700">Lazer</button>
          </div>
        </div>

        {/* Floating Back to List Button */}
        <div className="absolute bottom-10 left-0 right-0 z-[1000] flex justify-center px-4">
          <button
            onClick={() => navigate('/benefits')}
            className="bg-primary-blue text-white px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-2 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-xl">list</span>
            Visualizar em Lista
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default PartnersMap;
