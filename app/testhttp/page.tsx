'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { 
  ComposableMap, 
  Geographies, 
  Geography, 
  Marker, 
  ZoomableGroup 
} from 'react-simple-maps';

const COLOMBIA_TOPO_JSON = "https://raw.githubusercontent.com/finiterank/mapa-colombia-js/master/colombia-municipios.json";

interface SenaFeature {
  type: string;
  properties: {
    nombre: string;
    departamento: string;
    zona: string;
  };
  geometry: {
    type: string;
    coordinates: [number, number];
  };
}

const SenaMap = () => {
  const [mounted, setMounted] = useState(false);
  const [geoData, setGeoData] = useState<{ features: SenaFeature[] } | null>(null);

  useEffect(() => {
    setMounted(true);
    fetch('/sena_centros.geojson')
      .then(res => res.json())
      .then(data => setGeoData(data));
  }, []);

  if (!mounted) return <div className="p-10 text-center">Cargando mapa...</div>;

  return (
    <div className="w-full h-[600px] bg-slate-50 rounded-xl shadow-lg overflow-hidden border border-slate-200">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 2200,
          center: [-74, 4.5],
        }}
        className="w-full h-full"
      >
        <ZoomableGroup>
          <Geographies geography={COLOMBIA_TOPO_JSON}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  style={{
                    default: { fill: "#f1f5f9", stroke: "#cbd5e1", strokeWidth: 0.5, outline: "none" },
                    hover: { fill: "#e2e8f0", outline: "none" },
                    pressed: { fill: "#94a3b8", outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {geoData?.features.map((feature: SenaFeature) => (
            <Marker 
              key={feature.properties.nombre} 
              coordinates={feature.geometry.coordinates}
            >
              <circle 
                r={4} 
                fill="#39A900"
                stroke="#fff" 
                strokeWidth={1}
                className="cursor-pointer hover:fill-orange-500 transition-colors duration-200"
              />
              <title>
                {`${feature.properties.nombre}\nDepartamento: ${feature.properties.departamento}\nZona: ${feature.properties.zona}`}
              </title>
            </Marker>
          ))}
        </ZoomableGroup>
      </ComposableMap>
      
      <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur p-3 rounded-md border border-slate-200 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#39A900]"></div>
          <span className="font-medium text-slate-700">Centros de Formación SENA</span>
        </div>
        <p className="text-slate-500 mt-1 italic">Total: {geoData?.features.length ?? 0} centros</p>
      </div>
    </div>
  );
};

export default dynamic(() => Promise.resolve(SenaMap), {
  ssr: false
});
