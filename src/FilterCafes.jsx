/* import { metroRuOptions } from "./normalizator/metro"; */  // нормализация оказалась не нужна

export const metroOptions = [
  { name: "Арбатская", value: "Arbat" },
  { name: "Александровский сад", value: "Alexanders Garden" },
  { name: "Московская", value: "Moscow" },
  { name: "Парк Культуры", value: "Culture" },
  { name: "Театральная", value: "Theater" },
];


const FilterCafes = ({ value, onChange }) => {
    return (
        <div className="controls">
            <select
                name="subway"
                id="subway"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="All">Все</option>

                {metroOptions.map(({ name, value }) => (
                    <option key={value} value={value}>
                        {name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default FilterCafes;
