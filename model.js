const demoShips = [{
  id: 1,
  name: 'Fjordvik Havglimt',
  type: 'Arbeidsbåt',
  built: 2024,
  imo: '9984123',
  mmsi: '259018340',
  flag: 'Norge',
  call: 'LHVK',
  loa: '25,9',
  breadth: '12,0',
  gt: '355',
  speed: '10',
  pic: 0,
  company: 'Fjordvik Havdrift AS',
  desc: 'En moderne arbeidsbåt for havbruk, serviceoppdrag og krevende operasjoner langs kysten.'
}, {
  id: 2,
  name: 'Fjordvik Nordlys',
  type: 'Offshore service',
  built: 2018,
  imo: '9812357',
  mmsi: '257801220',
  flag: 'Norge',
  call: 'LJNM',
  loa: '65,2',
  breadth: '15,5',
  gt: '1 780',
  speed: '14',
  pic: 1,
  company: 'Fjordvik Havdrift AS',
  desc: 'Et allsidig servicefartøy for offshore- og kystoperasjoner.'
}, {
  id: 3,
  name: 'Fjordvik Fjordbris',
  type: 'Arbeidsbåt',
  built: 2022,
  imo: '',
  mmsi: '258269900',
  flag: 'Norge',
  call: 'LF3890',
  loa: '14,9',
  breadth: '7,5',
  gt: '85',
  speed: '12',
  pic: 2,
  company: 'Fjordvik Havdrift AS',
  desc: 'En effektiv katamaran for daglig drift og service.'
}, {
  id: 4,
  name: 'Fjordvik Havsund',
  type: 'Servicefartøy',
  built: 2021,
  imo: '9921346',
  mmsi: '258067210',
  flag: 'Norge',
  call: 'LMSE',
  loa: '24,0',
  breadth: '9,5',
  gt: '270',
  speed: '11',
  pic: 3,
  company: 'Fjordvik Havdrift AS',
  desc: 'Fleksibelt servicefartøy for oppdrag nær kysten.'
}];

// Kildedata og egne endringer holdes atskilt.
const model = {
  app: {
    currentPage: 'home',
    selectedShipId: 1
  },
  viewState: {
    fleet: {
      filter: ''
    },
    search: {
      picked: new Set()
    },
    publishing: {
      device: 'desktop',
      domainDraft: ''
    },
    preview: {
      returnPage: 'publishing',
      returnShipId: null,
      scrollTop: 0
    },
    gallery: {
      sourceSelection: {},
      publicSelection: {},
      nextUploadId: 1,
      lightbox: null,
      returnAction: null
    }
  },
  domain: {
    ships: demoShips,
    fleet: new Set([1, 2, 3]),
    published: new Set([1, 2]),
    overrides: {
      1: {
        desc: demoShips[0].desc
      },
      2: {
        desc: demoShips[1].desc
      },
      3: {
        desc: demoShips[2].desc
      }
    },
    photos: {},
    publishing: {
      layout: 'cards',
      brand: '#087b83',
      headline: '#173a4b',
      background: '#f5f7f7',
      font: 'Inter',
      fields: {
        type: true,
        built: true,
        length: true,
        tonnage: false,
        imo: false
      },
      domains: ['www.fjordvik.example']
    }
  }
};
const publicUrl = 'https://fleet.example/fjordvik';
const getSourceShip = id => model.domain.ships.find(v => v.id === Number(id)) || model.domain.ships[0];
const getFleetShip = id => {
  const v = getSourceShip(id),
    local = model.domain.overrides[id] || {};
  return {
    ...v,
    name: local.name?.trim() || v.name,
    type: local.type?.trim() || v.type,
    desc: local.desc || ''
  };
};
