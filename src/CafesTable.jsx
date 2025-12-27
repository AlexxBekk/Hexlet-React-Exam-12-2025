import { useEffect, useState } from 'react';
import FilterCafes from './FilterCafes';
import { metroCanonToRuMap, normalizeSubwayCode } from './normalizator/metro';

import grumpyCay from './assets/grumpyCat.jpg';

// делаю проще
export const aliasToRu = {
  Arbat: "Арбатская",
  "Alexanders Garden": "Александровский сад",
  Moscow: "Московская",
  Culture: "Парк Культуры",
  Theater: "Театральная", // прикрыть оба
  Theatr: "Театральная", // прикрыть оба
};


const PLACEHOLDER =
    'https://via.placeholder.com/150'; // битая что ли?

const CafesTable = (props) => {
    const [cafes, setCafes] = useState([]);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const load = async () => {
            const res = await fetch('/cafes');
            const raw = await res.json();
            const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;

            const cafesArray = parsed.cafes ?? [];

            setCafes(
                cafesArray.map(cafe => ({
                    ...cafe,
                    img: cafe.img?.trim() ? cafe.img : grumpyCay,
                    // пускаю raw станцию и пришиваю плейс тут
                }))
            );
        };

        load();
    }, []);


    const filtered =
        filter === 'All'
            ? cafes
            : cafes.filter(cafe => cafe.subwayCode === filter);


    return (
        <div className="cafesTable">
            <FilterCafes value={filter} onChange={setFilter} />

            <ul className="cardsList">
                {filtered.map(cafe => (
                    <li key={cafe.id} className="card">
                        <img
                            src={cafe.img}
                            alt=""
                        />
                        <h2>{cafe.name}</h2>
                        <p>{cafe.desc}</p>
                        <p>{cafe.address}</p>
                        <p>{`Станция метро: ${aliasToRu[cafe.subwayCode] ?? cafe.subwayCode}`}</p>  
                        <p>{cafe.workTime}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default CafesTable;