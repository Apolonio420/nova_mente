import React, { useState, useEffect } from 'react';
import ModelGallery from './ModelGallery';

const ModelGalleryContainer = () => {
  const [models, setModels] = useState([]);

  useEffect(() => {
    const exampleModels = [
      [
        { image: '/styles/WatercolorAnimalPortraits1.png', prompt: 'Un retrato de un colibrí en acuarela, con salpicaduras de colores vibrantes y detalles intrincados.' },
        { image: '/styles/WatercolorAnimalPortraits2.png', prompt: 'Un retrato de un león en acuarela, con salpicaduras de colores violetas y detalles intrincados.' }
      ],
      [
        { image: '/styles/botanica1.png', prompt: 'Una ilustración botánica audaz de una flor de loto, sin texto, destacando por su detalle y color.' },
        { image: '/styles/botanica2.png', prompt: 'Una ilustración botánica audaz de una rosa blanca en un jarrón, sin texto, destacando por su detalle y color.' }
      ],
      [
        { image: '/styles/FashionableFauna1.png', prompt: 'Un diseño de un ciervo vestido en atuendo hipster moderno.' },
        { image: '/styles/FashionableFauna2.png', prompt: 'Un diseño de un león vestido en atuendo hipster moderno.' }
      ],
      [
        { image: '/styles/geometrico1.png', prompt: 'Un diseño que exhibe un Lobo Wargo geométrico, con el texto: "The North Remembers" debajo, en un estilo claro y definido.' },
        { image: '/styles/geometrico2.png', prompt: 'Un diseño que exhibe un ciervo geométrico, con el texto: "Forest Guardian" debajo, en un estilo claro y definido.' }
      ],
      [
        { image: '/styles/popart1.png', prompt: 'Un retrato en estilo pop art de un león, con el texto "I\'m the King" debajo.' },
        { image: '/styles/popart2.png', prompt: 'Un retrato en estilo pop art de Marilyn Monroe, con el texto "Icono eterno" debajo.' }
      ],
      [
        { image: '/styles/japones1.png', prompt: 'Un diseño de un samurái antiguo en estilo serio, en blanco y negro.' },
        { image: '/styles/japones2.png', prompt: 'Un diseño de una geisha antigua en estilo serio, en blanco y negro.' }
      ],
      [
        { image: '/styles/kawaii1.png', prompt: 'Un diseño de un gatito kawaii, con ojos grandes y sonrientes, sin texto.' },
        { image: '/styles/kawaii2.png', prompt: 'Un diseño de un leoncito kawaii, con ojos grandes y sonrientes, sin texto.' }
      ],
      [
        { image: '/styles/mechanicalmenagerie1.png', prompt: 'Una versión mecánica de un tigre, con el texto: "Mechanical Beast" debajo, destacando por su diseño innovador y detalles mecánicos.' },
        { image: '/styles/mechanicalmenagerie2.png', prompt: 'Una versión mecánica de un pavo real, con el texto: "Mechanical Beauty" debajo, destacando por su diseño innovador y detalles mecánicos.' }
      ]
    ];
    setModels(exampleModels);
  }, []);

  return <ModelGallery models={models} />;
};

export default ModelGalleryContainer;

