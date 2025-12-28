export const initialPosts = [
  {
    id: 'post1',
    author: {
      id: 'user2',
      name: 'Carlos Viajero',
      avatar: 'https://i.pravatar.cc/150?u=user2',
    },
    location: 'Malecón de Quibdó',
    image: 'https://www.colombia.co/wp-content/uploads/2018/12/28-malecon-quibdo-01.jpg',
    caption: '¡Atardecer mágico en el Malecón! La brisa del Atrato y los colores del cielo son un espectáculo que no se pueden perder. #ChocóAsombroso',
    category: 'paisaje',
    likes: 124,
    comments: [
      { id: 'c1', author: 'Ana Exploradora', text: '¡Qué fotaza! Tengo que ir.' },
      { id: 'c2', author: 'Luis Aventura', text: 'Brutal ese cielo.' },
    ],
    createdAt: '2023-10-27T18:30:00Z',
  },
  {
    id: 'post2',
    author: {
      id: 'user3',
      name: 'Sofia Gastronómica',
      avatar: 'https://i.pravatar.cc/150?u=user3',
    },
    location: 'Restaurante "El Sabor del Pacífico"',
    image: 'https://offloadmedia.feverup.com/secretmedellin.co/wp-content/uploads/2022/07/20063604/restaurantes-colombia-medellin.jpg',
    caption: 'Probando el mejor sancocho de pescado del mundo. ¡Un plato que te reinicia la vida! El sabor del Chocó es único.',
    category: 'gastronomía',
    likes: 256,
    comments: [],
    createdAt: '2023-10-27T12:15:00Z',
  },
  {
    id: 'post3',
    author: {
      id: 'user4',
      name: 'David Naturaleza',
      avatar: 'https://i.pravatar.cc/150?u=user4',
    },
    location: 'Cerca de Bahía Solano',
    image: 'https://live.staticflickr.com/5283/5323984196_8241477a3d_b.jpg',
    caption: 'Encontramos esta cascada escondida después de una caminata por la selva. La recompensa valió cada paso. #NaturalezaPura',
    category: 'aventura',
    likes: 312,
    comments: [
       { id: 'c3', author: 'Elena Paz', text: '¡Increíble lugar!' },
    ],
    createdAt: '2023-10-26T15:00:00Z',
  },
];
