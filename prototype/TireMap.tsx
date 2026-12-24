import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPinned } from "lucide-react";
import L from "leaflet";
import type { SiteCopy } from "./siteData";
import "leaflet/dist/leaflet.css";

const addressSource = "https://vk.ru/wall-58975008_6848";
const coordinateSource = "https://bezpokrishek.tilda.ws/#rec697839091";
type TirePoint = [place: string, address: string, coordinates?: [latitude: number, longitude: number]];

// Addresses follow the VK post. Coordinates come from the post or matching addresses on the project map.
const points: TirePoint[] = [
  ["Алексин", "ул. Болотова, д. 18", [54.492421, 37.120705]],
  ["Арсеньево", "ул. Хорева, д. 24, корп. 2 (территория ООО УК «Ростоки»)"],
  ["Белёв", "ул. Спортивная, территория бывшей в/ч 61669 (в районе бывшего автопарка)", [53.818472, 36.136762]],
  ["Богородицк", "ул. 30 лет Победы, территория у строения 1В", [53.790292, 38.124939]],
  ["Венёвский округ", "1 км на запад от Слободы Коломенской", [54.369057, 38.249968]],
  ["Венёв", "ул. Станционная, д. 21а, стр. 5 (бизнес-центр)", [54.344402, 38.245522]],
  ["Волово", "ул. Слепцова, д. 13б", [53.553031, 37.994452]],
  ["Донской", "мкр. Центральный, ул. Комсомольская", [53.970286, 38.336321]],
  ["Дубенский округ", "с/о Опоченский, в 1,5 км восточнее посёлка Дубна", [54.15301, 36.990728]],
  ["Ефремовский округ", "д. Заречье (вблизи полигона ООО «Дизель»)", [53.167541, 38.135703]],
  ["Заокский район", "д. Новосёлки", [54.766052, 37.440707]],
  ["Каменский район", "с. Архангельское, ул. Советская, д. 33", [53.268574, 37.696606]],
  ["Кимовск", "ул. Маяковского, в районе дома № 44 (стройдвор ООО «ВК Системы»)"],
  ["Киреевск", "ул. Тесакова, в районе дома № 9а"],
  ["Липки", "ул. Октябрьская, д. 1а", [53.946079, 37.699238]],
  ["Куркино", "ул. Сахзаводская, д. 7 (кагатные поля)", [53.419582, 38.651416]],
  ["Новомосковск", "ул. Первомайская, д. 70", [53.999447, 38.286305]],
  ["Одоев", "ул. Победы, д. 2", [53.933476, 36.698605]],
  ["Новогуровский", "ул. Мира, д. 11 (у новой пожарной станции)", [54.467213, 37.339319]],
  ["Плавск", "ул. Орлова, д. 2а"],
  ["Славный", "ул. Мира, д. 18/1", [53.548387, 36.474044]],
  ["Суворов", "ул. Карла Маркса, в районе дома № 3"],
  ["Тёплое", "ул. Школьная, д. 55", [53.622579, 37.593983]],
  ["Тула", "Новомедвенский проезд, д. 15", [54.223459, 37.680014]],
  ["Узловая", "ул. Горняцкая, д. 8"],
  ["Чернь", "ул. Свободная, д. 4", [53.45127, 36.907993]],
  ["Щёкинский район", "с. Старая Колпна, промышленная зона в районе дома № 1а (МО Ломинцевское)", [54.01367, 37.549139]],
  ["Ясногорск", "КП, ул. Ишеева"],
];
const regionBounds = L.latLngBounds(points.flatMap(([, , coordinates]) => coordinates ? [coordinates] : []));

export function TireMap({ copy }: { copy: SiteCopy }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef(new Map<number, L.Marker>());
  const point = selected === null ? null : points[selected];

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const instance = L.map(element, { scrollWheelZoom: false, zoomControl: false, fadeAnimation: false });
      map.current = instance;
      const zoom = L.control.zoom({ zoomInTitle: "Увеличить масштаб", zoomOutTitle: "Уменьшить масштаб" });
      zoom.addTo(instance);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(instance);
      const icon = L.divIcon({ className: "tireMarker", iconSize: [32, 32] });
      points.forEach(([place, address, coordinates], index) => {
        if (!coordinates) return;
        const label = `${place} — ${address}`;
        const popup = document.createElement("span");
        popup.textContent = label;
        const marker = L.marker(coordinates, { icon, title: label })
          .bindPopup(popup, { autoPan: false })
          .on("click", () => setSelected(index))
          .addTo(instance);
        marker.getElement()?.setAttribute("aria-label", label);
        markers.current.set(index, marker);
      });
      instance.fitBounds(regionBounds, { padding: [24, 24] });
      setMapReady(true);
    }, { rootMargin: "250px" });
    observer.observe(element);
    return () => {
      observer.disconnect();
      map.current?.remove();
      map.current = null;
      markers.current.clear();
    };
  }, []);

  useEffect(() => {
    const instance = map.current;
    if (!mapReady || !instance) return;
    markers.current.forEach((marker, index) => {
      marker.getElement()?.classList.toggle("selected", index === selected);
      marker.setZIndexOffset(index === selected ? 1000 : 0);
    });
    const marker = selected === null ? undefined : markers.current.get(selected);
    if (marker) {
      instance.panTo(marker.getLatLng(), { animate: false });
      marker.openPopup();
    } else {
      instance.closePopup();
      instance.fitBounds(regionBounds, { padding: [24, 24], animate: false });
    }
  }, [selected, mapReady]);

  return (
    <section className="mapBlock block" id="map">
      <div className="wrap">
        <div className="sectionTitle"><h2 id="tire-map-title">{copy.mapTitle}</h2><MapPinned aria-hidden="true" /></div>
        <p className="mapIntro">{copy.mapIntro}</p>
        <div className="mapGrid">
          <div>
            <label htmlFor="tire-point">Пункт приёма</label>
            <select id="tire-point" value={selected ?? ""} onChange={(event) => setSelected(event.target.value === "" ? null : Number(event.target.value))}>
              <option value="">Выберите адрес</option>
              {points.map(([place, address], index) => <option value={index} key={`${place}-${address}`}>{place} — {address}</option>)}
            </select>
            <div className="mapRecords" aria-live="polite">
              {point && <article>
                <h3>{point[0]}</h3>
                <p>{point[1]}</p>
                {point[2] ? (
                  <a className="more" href={`https://www.openstreetmap.org/?mlat=${point[2][0]}&mlon=${point[2][1]}#map=17/${point[2].join("/")}`} target="_blank" rel="noopener noreferrer">Открыть метку <ArrowUpRight /></a>
                ) : (
                  <>
                    <p>Точные координаты не опубликованы.</p>
                    <a className="more" href={`https://yandex.ru/maps/?text=${encodeURIComponent(`Тульская область, ${point[0]}, ${point[1].split(" (")[0]}`)}`} target="_blank" rel="noopener noreferrer">Искать по адресу <ArrowUpRight /></a>
                  </>
                )}
              </article>}
            </div>
            <div className="mapSources">
              <a className="more" href={addressSource}>{copy.tireCollectionLink} <ArrowUpRight /></a>
              <a className="more" href={coordinateSource}>Карта проекта «Без покрышек 71» <ArrowUpRight /></a>
            </div>
            <p className="mapNote">{copy.mapNote}</p>
          </div>
          <div className="tireMap" role="region" aria-labelledby="tire-map-title" ref={container} />
        </div>
      </div>
    </section>
  );
}
