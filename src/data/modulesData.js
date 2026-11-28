export const modulesData = [
  {
    id: 'acceso-y-perfil',
    number: 1,
    title: 'Entrar a Ugoke y ver tu perfil',
    shortTitle: 'Entrar a Ugoke',
    description: 'Cómo entrar con tu DNI, revisar tus datos y cambiar tu clave, desde el celular o la compu.'
  },
  {
    id: 'mis-ejercicios',
    number: 2,
    title: 'Tus planes y ejercicios',
    shortTitle: 'Tus ejercicios',
    description: 'Cómo ver tu plan, repasar los anteriores, entender series y repeticiones, y descargar tu rutina en PDF.'
  },
  {
    id: 'contacto',
    number: 3,
    title: 'A quién pedirle ayuda',
    shortTitle: 'Pedir ayuda',
    description: 'Cómo escribirle a tu kinesiólogo por WhatsApp y dónde encontrar ayuda si tenés dudas con la página.'
  },
  {
    id: 'evaluacion',
    number: 4,
    title: 'Comprobá lo que aprendiste',
    shortTitle: 'Comprobar',
    description: 'Situaciones de todos los días y una lista de lo que ya sabés hacer.'
  }
];

// Podcasts grabados por el equipo: cualquier MP3 o M4A guardado en src/assets/audio/ se incluye
// automáticamente al compilar. Si falta alguno, la audio-guía usa la voz sintetizada del navegador.
const recordedAudio = import.meta.glob('../assets/audio/*.{mp3,m4a}', {
  eager: true,
  query: '?url',
  import: 'default'
});

// Nombre del archivo sin extensión: sirve tanto el .m4a como el .mp3 (si están los dos, gana el .m4a)
const audioFiles = {
  'inicio': 'inicio',
  'acceso-y-perfil': 'modulo-1',
  'mis-ejercicios': 'modulo-2',
  'contacto': 'modulo-3',
  'evaluacion': 'modulo-4',
  'encuesta': 'encuesta'
};

const findAudio = (name) =>
  recordedAudio[`../assets/audio/${name}.m4a`] || recordedAudio[`../assets/audio/${name}.mp3`] || null;

export const moduleAudioTracks = Object.fromEntries(
  Object.entries(audioFiles).map(([tabId, name]) => [tabId, findAudio(name)])
);

export const audioScripts = {
  'inicio': "Hola, te damos la bienvenida a la capacitación de Ugoke. Acá vas a aprender, paso a paso, a usar la plataforma para hacer tus ejercicios en casa. Si todavía no lo hiciste, empezá creando el acceso directo en tu celular. Después seguí por el módulo 1. Podés ir a tu ritmo y volver cuando quieras.",
  'acceso-y-perfil': "En este módulo vas a aprender a entrar a Ugoke por primera vez. Tu kinesiólogo crea tu ficha y te da tu usuario, que es tu DNI, y una clave temporal. Podés entrar desde el celular o la computadora. Acordate de cambiar tu clave, y de tocar Cerrar sesión si usás un equipo que no es tuyo.",
  'mis-ejercicios': "En este módulo vas a aprender a ver tu plan de ejercicios. A la izquierda de la pantalla está tu plan en progreso. Al tocar un ejercicio, ves cuántas series y repeticiones te indicó tu kinesiólogo, y el tiempo. Si te vas a quedar sin internet, descargá antes tu plan en PDF.",
  'contacto': "En este módulo vas a ver a quién pedirle ayuda. La regla es simple: si tenés dudas con la página, mirá el video tutorial o escribile a soporte. Si sentís un dolor fuerte o una molestia mientras hacés un ejercicio, frená y escribile enseguida a tu kinesiólogo por WhatsApp, al 351 212 5344.",
  'evaluacion': "Llegaste al último módulo. No es un examen: son nueve situaciones de todos los días, para que compruebes lo que aprendiste. Después vas a marcar lo que ya sabés hacer.",
  'encuesta': "Tu opinión nos ayuda mucho. En esta encuesta nos podés contar cómo te resultó la capacitación y qué mejorarías. Es anónima y lleva menos de 2 minutos."
};
