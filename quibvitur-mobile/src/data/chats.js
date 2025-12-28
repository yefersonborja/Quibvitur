export const chatZones = [
  {
    id: 'zone1',
    name: 'Quibdó - Centro',
    avatar: 'https://www.colombia.co/wp-content/uploads/2018/12/28-cristo-quibdo-01.jpg',
    lastMessage: '¡Claro! Te recomiendo el restaurante "El Sabor del Pacífico".',
    timestamp: '10:45 AM',
    unread: 2,
    channels: {
      general: [
        { id: 'm1', text: 'Hola a todos, ¿alguna recomendación para almorzar hoy?', author: 'Ana', isMe: false },
        { id: 'm2', text: '¡Claro! Te recomiendo el restaurante "El Sabor del Pacífico".', author: 'Carlos', isMe: false },
        { id: 'm3', text: '¡Gracias! ¿Saben si es muy costoso?', author: 'Ana', isMe: false },
        { id: 'm4', text: '¡Hola! Voy a ir, ¡gracias por la recomendación!', author: 'Yo', isMe: true },
      ],
      comida: [],
      planes: [],
    }
  },
  {
    id: 'zone2',
    name: 'Bahía Solano - Playas',
    avatar: 'https://colombia.travel/sites/default/files/2023-01/PLAYA-EL-ALMEJAL-BAHIA-SOLANO-CHOCO.jpg',
    lastMessage: 'Sale tour para avistamiento de ballenas a las 8 AM.',
    timestamp: '9:15 AM',
    unread: 0,
    channels: {
      general: [
        { id: 'm5', text: '¿Alguien sabe a qué hora salen los tours para ver ballenas?', author: 'Laura', isMe: false },
        { id: 'm6', text: 'Sale tour para avistamiento de ballenas a las 8 AM.', author: 'Guía Local', isMe: false },
      ],
      comida: [],
      planes: [],
    }
  },
  {
    id: 'zone3',
    name: 'PNN Utría',
    avatar: 'https://colombia.travel/sites/default/files/2022-09/parque-nacional-natural-utria-choco_0.jpg',
    lastMessage: 'Recuerden llevar repelente y agua.',
    timestamp: 'Ayer',
    unread: 1,
    channels: {
      general: [
        { id: 'm7', text: 'Recuerden llevar repelente y agua.', author: 'Admin', isMe: false },
      ],
      comida: [],
      planes: [],
    }
  },
];
