import { metroRuOptions } from "./normalizator/metro";

const FilterCafes = ({ value, onChange }) => {
    return (
        <div className="controls">
            <select
                name="subway"
                id="subway"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="all">Все</option>

                {metroRuOptions.map(({ name, value }) => (
                    <option key={value} value={value}>
                        {name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default FilterCafes;
