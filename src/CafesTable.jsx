import { useEffect, useState } from 'react';
import FilterCafes from './FilterCafes';
import { metroCanonToRuMap, normalizeSubwayCode } from './normalizator/metro';

import grumpyCay from './assets/grumpyCat.jpg';

const PLACEHOLDER =
    'https://via.placeholder.com/150'; // битая что ли?

const CafesTable = (props) => {
    const [cafes, setCafes] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const load = async () => {
            const res = await fetch('/cafes');
            const raw = await res.json();        // тут ещё стрингифай

            const data = typeof raw === 'string'
                ? JSON.parse(raw)
                : raw;

            const normalized = data.cafes.map(cafe => ({
                ...cafe,
                subwayCode: normalizeSubwayCode(cafe.subwayCode),
            }));

            setCafes(normalized);
        };

        load();
    }, []);


    const filtered =
        filter === 'all'
            ? cafes
            : cafes.filter(c => c.subwayCode === filter);

    return (
        <div className="cafesTable">
            <FilterCafes value={filter} onChange={setFilter} />

            <ul className="cardsList">
                {filtered.map(cafe => (
                    <li key={cafe.id} className="card">
                        <img
                            src={cafe.img || grumpyCay}
                            alt=""
                        />
                        <h2>{cafe.name}</h2>
                        <p>{cafe.desc}</p>
                        <p>{cafe.address}</p>
                        <p>{`Станция метро: ${metroCanonToRuMap[cafe.subwayCode] ?? cafe.subwayCode}`}</p>  {/* если в мапе нет - грязный фолбак */}
                        <p>{cafe.workTime}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default CafesTable;