// El informe de capacitadores guarda el índice de cada opción: no cambiar el orden
// de las opciones ni los id de los casos, solo sus textos.
export const simulatorStages = [
  {
    number: 1,
    title: 'Antes de empezar',
    description: 'Cómo entrar fácil y cuidar tu información.',
    cases: [
      {
        id: 1,
        tema: 'Cerrar sesión en un celular que no es tuyo',
        repaso: { tab: 'acceso-y-perfil', label: 'Repasar el módulo 1' },
        text: 'Terminaste tu rutina con el celular de un familiar. ¿Qué hacés antes de devolverlo?',
        options: [
          {
            text: 'Minimizo el navegador o bloqueo el teléfono.',
            correct: false,
            feedback: 'Así tu sesión sigue abierta, y quien use el celular después puede ver tu información. Lo seguro es tocar "Cerrar sesión".'
          },
          {
            text: 'Toco "Cerrar sesión" en el menú lateral de Ugoke.',
            correct: true,
            feedback: 'Con la sesión cerrada, tu información de salud queda protegida.'
          },
          {
            text: 'Borro las fotos y las apps del celular para no dejar rastro.',
            correct: false,
            feedback: 'No hace falta, y puede ser un problema para quien te prestó el celular. Además, tu sesión seguiría abierta. Alcanza con tocar "Cerrar sesión".'
          }
        ]
      },
      {
        id: 2,
        tema: 'Crear el acceso directo en tu celular',
        repaso: { tab: 'inicio', label: 'Ver el acceso directo en Inicio' },
        text: 'Querés entrar a hacer tus ejercicios sin buscar el enlace todos los días. ¿Qué es lo más práctico?',
        options: [
          {
            text: 'Mandarme el enlace por correo todos los días.',
            correct: false,
            feedback: 'Funciona, pero es un trabajo de más cada día. Con un acceso directo entrás de un toque.'
          },
          {
            text: 'Dejar el navegador abierto todo el tiempo.',
            correct: false,
            feedback: 'Gasta batería y, si el celular se reinicia, perdés la pantalla. Un acceso directo es más simple.'
          },
          {
            text: 'Crear un acceso directo en la pantalla del celular.',
            correct: true,
            feedback: 'Con el acceso directo entrás a Ugoke de un toque, como a cualquier app. Si todavía no lo hiciste, está explicado en Inicio.'
          }
        ]
      },
      {
        id: 3,
        tema: 'Qué hacer si te olvidás la clave',
        repaso: { tab: 'contacto', label: 'Repasar el módulo 3' },
        text: 'Querés entrar a Ugoke, aparece "Credenciales incorrectas" y no te acordás de la clave. ¿Qué hacés?',
        options: [
          {
            text: 'Le escribo a soporte (contacto@ugoke.com) o le pido una clave nueva a mi kinesiólogo.',
            correct: true,
            feedback: 'Así recuperás tu clave de forma segura y no perdés nada de tu historial.'
          },
          {
            text: 'Creo una cuenta nueva con el DNI de un familiar para ver los ejercicios.',
            correct: false,
            feedback: 'Cada plan está armado para una sola persona. Hacer los ejercicios de otra cuenta puede lastimarte.'
          },
          {
            text: 'Pruebo muchas claves distintas, una atrás de otra, hasta que alguna funcione.',
            correct: false,
            feedback: 'Muchos intentos seguidos pueden bloquear tu acceso por seguridad. Mejor pedile ayuda a soporte o a tu kinesiólogo.'
          }
        ]
      }
    ]
  },
  {
    number: 2,
    title: 'Haciendo tus ejercicios',
    description: 'Cómo seguir tu plan y qué hacer si algo duele.',
    cases: [
      {
        id: 4,
        tema: 'Respetar series, repeticiones y descansos',
        repaso: { tab: 'mis-ejercicios', label: 'Repasar el módulo 2' },
        text: 'Tu plan dice: "3 series de 10 repeticiones, con 45 segundos de descanso". ¿Cómo lo hacés?',
        options: [
          {
            text: 'Hago 10 repeticiones, descanso 45 segundos y repito hasta completar 3 veces.',
            correct: true,
            feedback: 'El descanso también es parte del ejercicio: le da tiempo al músculo para recuperarse.'
          },
          {
            text: 'Hago las 30 repeticiones seguidas, así termino más rápido.',
            correct: false,
            feedback: 'Sin descanso, el músculo se cansa antes y el cuerpo compensa con malas posturas. Respetá las pausas.'
          },
          {
            text: 'Hago 3 repeticiones cada media hora, a lo largo de todo el día.',
            correct: false,
            feedback: 'Así no se cumple lo que indicó tu kinesiólogo. Hacé las 3 series en un mismo momento, con sus descansos.'
          }
        ]
      },
      {
        id: 5,
        tema: 'Frenar si aparece un dolor fuerte',
        repaso: { tab: 'contacto', label: 'Repasar el módulo 3' },
        text: 'En la repetición 6 sentís de golpe un dolor fuerte y punzante en la zona que estás tratando, como un 7 de 10. ¿Qué hacés?',
        options: [
          {
            text: 'Aprieto los dientes y termino la serie: si duele, es porque sirve.',
            correct: false,
            feedback: 'Eso de "si no duele, no sirve" es un mito. Un dolor fuerte y de golpe es un aviso de tu cuerpo: frená.'
          },
          {
            text: 'Freno, dejo descansar la zona y le escribo a mi kinesiólogo por WhatsApp (351 212 5344).',
            correct: true,
            feedback: 'Frenar a tiempo evita un problema mayor, y tu kinesiólogo puede revisar o ajustar tu plan.'
          },
          {
            text: 'Tomo analgésicos por mi cuenta y sigo con la rutina para que se me pase.',
            correct: false,
            feedback: 'El analgésico puede tapar una lesión y demorar el tratamiento. Frená y avisale a tu kinesiólogo.'
          }
        ]
      },
      {
        id: 6,
        tema: 'Cuidar la postura antes que la velocidad',
        repaso: { tab: 'mis-ejercicios', label: 'Repasar el módulo 2' },
        text: 'Querés terminar rápido y, por apurarte, notás que empezás a arquear la espalda. ¿Qué es lo más importante?',
        options: [
          {
            text: 'Seguir igual de rápido, aunque sienta un tirón en la cintura.',
            correct: false,
            feedback: 'Los tirones por ir rápido pueden lastimar la espalda. En rehabilitación importa más hacerlo bien que hacerlo rápido.'
          },
          {
            text: 'Dejar la rutina para siempre, porque no me sale.',
            correct: false,
            feedback: 'No hace falta dejar. Alcanza con bajar la velocidad y cuidar la postura.'
          },
          {
            text: 'Bajar el ritmo y mantener la espalda derecha y estable.',
            correct: true,
            feedback: 'Cada movimiento bien hecho vale más que terminar rápido. El ritmo lo marcás vos.'
          }
        ]
      }
    ]
  },
  {
    number: 3,
    title: 'Por tu cuenta',
    description: 'Cómo seguir sin internet, a quién pedirle ayuda y cómo llegar a tu control.',
    cases: [
      {
        id: 7,
        tema: 'Seguir tu plan sin internet',
        repaso: { tab: 'mis-ejercicios', label: 'Repasar el módulo 2' },
        text: 'Es sábado a la mañana, se cortó internet y te toca hacer tus ejercicios. ¿Qué hacés?',
        options: [
          {
            text: 'Dejo los ejercicios hasta que vuelva internet.',
            correct: false,
            feedback: 'No hace falta frenar: podés seguir con el PDF de tu plan. Cortar varios días puede demorar tu recuperación.'
          },
          {
            text: 'Sigo mi rutina con el PDF de mi plan, que descargué antes.',
            correct: true,
            feedback: 'Con el PDF descargado o impreso seguís tu plan sin depender de internet.'
          },
          {
            text: 'Hago ejercicios que veo en las redes sociales.',
            correct: false,
            feedback: 'Esos ejercicios no están pensados para vos: pueden empeorar tu problema o hacerte caer.'
          }
        ]
      },
      {
        id: 8,
        tema: 'Elegir el canal correcto para cada consulta',
        repaso: { tab: 'contacto', label: 'Repasar el módulo 3' },
        text: 'Tenés un problema con tu clave de Ugoke y no podés resolverlo por tu cuenta. ¿A quién recurrís?',
        options: [
          {
            text: 'Llamo al 107 o voy a la guardia del hospital.',
            correct: false,
            feedback: 'El 107 es para emergencias médicas graves. De las claves se ocupa soporte.'
          },
          {
            text: 'Dejo la rehabilitación, porque no puedo entrar.',
            correct: false,
            feedback: 'No hace falta dejar por una clave: soporte te ayuda a resolverlo.'
          },
          {
            text: 'Le escribo a soporte (contacto@ugoke.com) y dejo el WhatsApp para consultas de salud.',
            correct: true,
            feedback: 'Soporte se ocupa de la página y tu kinesiólogo, de tu cuerpo. Así cada consulta llega a quien corresponde.'
          }
        ]
      },
      {
        id: 9,
        tema: 'Preparar tu control con el kinesiólogo',
        repaso: { tab: 'mis-ejercicios', label: 'Repasar el módulo 2' },
        text: 'Completaste tus sesiones de la semana y pronto tenés control con tu kinesiólogo. ¿Qué te conviene hacer antes?',
        options: [
          {
            text: 'Reviso mis planes en Ugoke y anoto cómo me sentí con los ejercicios.',
            correct: true,
            feedback: 'Con esas notas, tu kinesiólogo puede ajustar mejor tu plan.'
          },
          {
            text: 'Me agrego más repeticiones por mi cuenta, para avanzar más rápido.',
            correct: false,
            feedback: 'Cambiar la carga es una decisión de tu kinesiólogo. Contale cómo te sentís y lo definen en el control.'
          },
          {
            text: 'Borro el acceso directo de Ugoke, para no llevar registros al control.',
            correct: false,
            feedback: 'Así te costaría más entrar, y tu kinesiólogo necesita saber cómo venís. Mejor llevá tus anotaciones.'
          }
        ]
      }
    ]
  }
];
