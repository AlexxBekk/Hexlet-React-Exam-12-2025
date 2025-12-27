// не знаю часть ли это задания и вопрос с загвоздкой, но нормализую как по данным метрополитена оно SSoT, все остальное алиасы
// видимо все таки надо было, театральная на в fixture и в примере гитхаба разные
export const metroStations = [
  {
    nameRu: 'Арбатская',
    value: 'Arbatskaya',
    aliases: ['Arbat'],
  },
  {
    nameRu: 'Александровский сад',
    value: 'Aleksandrovsky Sad',
    aliases: ['Alexanders Garden'],
  },
  {
    nameRu: 'Московская',
    value: 'Moskovskaya',
    aliases: ['Moscow'],
  },
  {
    nameRu: 'Парк Культуры',
    value: 'Park Kultury',
    aliases: ['Culture', 'Garden of Culture'],
  },
  {
    nameRu: 'Театральная',
    value: 'Teatralnaya',
    aliases: ['Theater', 'Theatr'],
  },
];

export const metroCanonToRuMap = metroStations.reduce((acc, station) => {
  acc[station.value] = station.nameRu;
  return acc;
}, {});

export const metroRuOptions = metroStations.map((s) => ({
  name: s.nameRu,
  value: s.value,
}));

export const normalizeSubwayCode = (rawCode) => {
  const station = metroStations.find(
    (s) => s.value === rawCode || s.aliases.includes(rawCode)
  );

  return station ? station.value : rawCode;
};
