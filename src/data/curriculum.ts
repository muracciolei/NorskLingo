export type Vocab = {
  no: string
  es: string
  emoji?: string
  article?: 'en' | 'ei' | 'et'
  hint?: string
}

export type Sentence = {
  no: string
  es: string
}

export type Lesson = {
  id: string
  title: string
  vocab: Vocab[]
  sentences: Sentence[]
  kind?: 'lesson' | 'checkpoint'
}

export type Unit = {
  id: string
  number: number
  title: string
  subtitle: string
  color: string
  colorDark: string
  colorLight: string
  textOn: 'light' | 'dark'
  icon: string
  grammar: {
    title: string
    body: string
  }
  lessons: Lesson[]
}

export type FlatLesson = {
  lesson: Lesson
  unit: Unit
  unitIndex: number
  lessonIndex: number
  globalIndex: number
}

const L = (id: string, title: string, vocab: Vocab[], sentences: Sentence[]): Lesson => ({
  id,
  title,
  vocab,
  sentences,
  kind: 'lesson',
})

const CHECK = (id: string, title: string): Lesson => ({
  id,
  title,
  vocab: [],
  sentences: [],
  kind: 'checkpoint',
})

export const curriculum: Unit[] = [
  {
    id: 'u1',
    number: 1,
    title: 'Primeros pasos',
    subtitle: 'Saludos, presentaciones y cortesía',
    color: '#58cc02',
    colorDark: '#46a302',
    colorLight: '#e9f9d8',
    textOn: 'light',
    icon: '👋',
    grammar: {
      title: 'El noruego es más fácil de lo que parece',
      body:
        'El orden de la oración es como en español: sujeto + verbo + resto. Los verbos no cambian según la persona: jeg heter, du heter, han heter.\n\nEl pronombre "du" es informal y se usa con todo el mundo. No existe el "usted" cotidiano: "De" es muy formal y casi no se usa.\n\nLos sustantivos tienen género: en (masculino), ei (femenino) y et (neutro). Por ahora no te preocupes: los vas a ir incorporando de a poco.',
    },
    lessons: [
      L(
        'u1l1',
        'Hola y chau',
        [
          { no: 'hei', es: 'hola', emoji: '👋' },
          { no: 'god morgen', es: 'buenos días', emoji: '🌅' },
          { no: 'god kveld', es: 'buenas noches (saludo)', emoji: '🌆' },
          { no: 'ha det', es: 'chau', emoji: '🫡' },
          { no: 'takk', es: 'gracias', emoji: '🙏' },
          { no: 'unnskyld', es: 'perdón', emoji: '🙇' },
        ],
        [
          { no: 'Hei! Hvordan har du det?', es: '¡Hola! ¿Cómo estás?' },
          { no: 'Jeg har det bra, takk.', es: 'Estoy bien, gracias.' },
          { no: 'Tusen takk!', es: '¡Muchas gracias!' },
          { no: 'Ha det bra!', es: '¡Que estés bien!' },
        ],
      ),
      L(
        'u1l2',
        '¿Cómo te llamás?',
        [
          { no: 'jeg', es: 'yo' },
          { no: 'du', es: 'vos' },
          { no: 'han', es: 'él' },
          { no: 'hun', es: 'ella' },
          { no: 'hete', es: 'llamarse', hint: 'jeg heter = me llamo' },
          { no: 'hyggelig', es: 'agradable', emoji: '😊' },
        ],
        [
          { no: 'Hva heter du?', es: '¿Cómo te llamás?' },
          { no: 'Jeg heter Ana.', es: 'Me llamo Ana.' },
          { no: 'Hyggelig å møte deg.', es: 'Encantado de conocerte.' },
          { no: 'Hva heter han?', es: '¿Cómo se llama él?' },
        ],
      ),
      L(
        'u1l3',
        'De dónde sos',
        [
          { no: 'komme fra', es: 'venir de / ser de', hint: 'jeg kommer fra = soy de' },
          { no: 'bo', es: 'vivir', emoji: '🏠', hint: 'jeg bor = vivo' },
          { no: 'snakke', es: 'hablar', emoji: '🗣️' },
          { no: 'norsk', es: 'noruego', emoji: '🇳🇴' },
          { no: 'spansk', es: 'español', emoji: '🇦🇷' },
          { no: 'Norge', es: 'Noruega', emoji: '🏔️' },
        ],
        [
          { no: 'Jeg kommer fra Argentina.', es: 'Soy de Argentina.' },
          { no: 'Jeg bor i Buenos Aires.', es: 'Vivo en Buenos Aires.' },
          { no: 'Jeg snakker spansk og litt norsk.', es: 'Hablo español y un poco de noruego.' },
          { no: 'Hun er fra Norge.', es: 'Ella es de Noruega.' },
        ],
      ),
      L(
        'u1l4',
        'Por favor y perdón',
        [
          { no: 'ja', es: 'sí', emoji: '👍' },
          { no: 'nei', es: 'no', emoji: '👎' },
          { no: 'vær så snill', es: 'por favor', emoji: '🥺' },
          { no: 'selvfølgelig', es: 'obvio', emoji: '💁' },
          { no: 'kanskje', es: 'quizás', emoji: '🤔' },
          { no: 'beklager', es: 'lo siento', emoji: '😔' },
        ],
        [
          { no: 'Kan du hjelpe meg?', es: '¿Me podés ayudar?' },
          { no: 'Ja, selvfølgelig.', es: 'Sí, obvio.' },
          { no: 'Vær så snill og hjelp meg.', es: 'Por favor, ayudame.' },
          { no: 'Det er greit.', es: 'Está bien.' },
        ],
      ),
      CHECK('u1c', 'Checkpoint: Primeros pasos'),
    ],
  },
  {
    id: 'u2',
    number: 2,
    title: 'Comida y bebida',
    subtitle: 'Café, restaurante y sabores',
    color: '#ff9600',
    colorDark: '#e08600',
    colorLight: '#fff3d6',
    textOn: 'light',
    icon: '☕',
    grammar: {
      title: 'Pedir comida como un local',
      body:
        'Para pedir algo usá "Jeg vil ha..." (quiero...) o "Kan jeg få...?" (¿me das...?). Son las fórmulas más naturales en un café o restaurante.\n\n"Vil du ha...?" significa "¿Querés...?". "Jeg liker ikke..." es "no me gusta...".\n\nLos sustantivos llevan artículo: en kaffe (un café), et glass (un vaso), ei flaske (una botella). En plural, muchos terminan en -er: bananer, tomater.',
    },
    lessons: [
      L(
        'u2l1',
        'En el café',
        [
          { no: 'kaffe', es: 'café', emoji: '☕', article: 'en' },
          { no: 'te', es: 'té', emoji: '🍵', article: 'en' },
          { no: 'vann', es: 'agua', emoji: '💧', article: 'et' },
          { no: 'melk', es: 'leche', emoji: '🥛', article: 'ei' },
          { no: 'brød', es: 'pan', emoji: '🍞', article: 'et' },
          { no: 'ost', es: 'queso', emoji: '🧀', article: 'en' },
        ],
        [
          { no: 'Jeg vil ha en kaffe, takk.', es: 'Quiero un café, por favor.' },
          { no: 'Kan jeg få et glass vann?', es: '¿Me das un vaso de agua?' },
          { no: 'Vil du ha te?', es: '¿Querés té?' },
          { no: 'Jeg liker ikke melk.', es: 'No me gusta la leche.' },
        ],
      ),
      L(
        'u2l2',
        'Frutas y verduras',
        [
          { no: 'eple', es: 'manzana', emoji: '🍎', article: 'et' },
          { no: 'banan', es: 'banana', emoji: '🍌', article: 'en' },
          { no: 'appelsin', es: 'naranja', emoji: '🍊', article: 'en' },
          { no: 'jordbær', es: 'frutilla', emoji: '🍓', article: 'et' },
          { no: 'potet', es: 'papa', emoji: '🥔', article: 'en' },
          { no: 'tomat', es: 'tomate', emoji: '🍅', article: 'en' },
        ],
        [
          { no: 'Jeg spiser et eple.', es: 'Como una manzana.' },
          { no: 'Hun kjøper bananer.', es: 'Ella compra bananas.' },
          { no: 'Vi har tomater og poteter.', es: 'Tenemos tomates y papas.' },
          { no: 'Liker du jordbær?', es: '¿Te gustan las frutillas?' },
        ],
      ),
      L(
        'u2l3',
        'En el restaurante',
        [
          { no: 'fisk', es: 'pescado', emoji: '🐟', article: 'en' },
          { no: 'kjøtt', es: 'carne', emoji: '🥩', article: 'et' },
          { no: 'kylling', es: 'pollo', emoji: '🍗', article: 'en' },
          { no: 'ris', es: 'arroz', emoji: '🍚', article: 'en' },
          { no: 'suppe', es: 'sopa', emoji: '🍲', article: 'ei' },
          { no: 'regning', es: 'cuenta', emoji: '🧾', article: 'ei' },
        ],
        [
          { no: 'Jeg vil bestille fisk.', es: 'Quiero pedir pescado.' },
          { no: 'Kan jeg se menyen?', es: '¿Puedo ver el menú?' },
          { no: 'Regningen, takk.', es: 'La cuenta, por favor.' },
          { no: 'Maten er veldig god.', es: 'La comida está muy rica.' },
        ],
      ),
      L(
        'u2l4',
        'Sabores',
        [
          { no: 'søt', es: 'dulce', emoji: '🍬' },
          { no: 'salt', es: 'salado', emoji: '🧂' },
          { no: 'sur', es: 'ácido', emoji: '🍋' },
          { no: 'god', es: 'rico / bueno', emoji: '😋' },
          { no: 'vond', es: 'feo / malo', emoji: '🤢' },
          { no: 'mett', es: 'lleno (de comida)', emoji: '🫄' },
        ],
        [
          { no: 'Kaken er søt.', es: 'La torta es dulce.' },
          { no: 'Suppen er for salt.', es: 'La sopa está muy salada.' },
          { no: 'Jeg er mett, takk.', es: 'Estoy lleno, gracias.' },
          { no: 'Vil du smake?', es: '¿Querés probar?' },
        ],
      ),
      CHECK('u2c', 'Checkpoint: Comida y bebida'),
    ],
  },
  {
    id: 'u3',
    number: 3,
    title: 'Familia y amigos',
    subtitle: 'La gente que te importa',
    color: '#ce82ff',
    colorDark: '#a568cc',
    colorLight: '#f6e9ff',
    textOn: 'light',
    icon: '👨‍👩‍👧',
    grammar: {
      title: 'Posesivos: mi, tu, su',
      body:
        'Los posesivos van después del sustantivo y este toma la forma definida: "moren min" (mi mamá), "broren min" (mi hermano), "familien min" (mi familia).\n\nmin = mi (para en/ei), mi = mi (para et): "barnet mitt" (mi hijo/a).\n\ndin/di/ditt = tu, hans = su (de él), hennes = su (de ella), vår = nuestro, deres = de ustedes.\n\nOjo: "barn" significa hijo o hija; si necesitás aclarar, decí "sønnen min" o "datteren min".',
    },
    lessons: [
      L(
        'u3l1',
        'La familia',
        [
          { no: 'mor', es: 'mamá', emoji: '👩', article: 'ei' },
          { no: 'far', es: 'papá', emoji: '👨', article: 'en' },
          { no: 'søster', es: 'hermana', emoji: '👧', article: 'ei' },
          { no: 'bror', es: 'hermano', emoji: '👦', article: 'en' },
          { no: 'bestemor', es: 'abuela', emoji: '👵', article: 'ei' },
          { no: 'bestefar', es: 'abuelo', emoji: '👴', article: 'en' },
        ],
        [
          { no: 'Dette er familien min.', es: 'Esta es mi familia.' },
          { no: 'Jeg har en søster.', es: 'Tengo una hermana.' },
          { no: 'Moren min bor i Oslo.', es: 'Mi mamá vive en Oslo.' },
          { no: 'Bestefaren min er norsk.', es: 'Mi abuelo es noruego.' },
        ],
      ),
      L(
        'u3l2',
        'Pareja e hijos',
        [
          { no: 'kone', es: 'esposa', emoji: '💍', article: 'ei' },
          { no: 'mann', es: 'esposo / hombre', emoji: '👨', article: 'en' },
          { no: 'barn', es: 'hijo/a, nene/a', emoji: '🧒', article: 'et' },
          { no: 'sønn', es: 'hijo', emoji: '👦', article: 'en' },
          { no: 'datter', es: 'hija', emoji: '👧', article: 'ei' },
          { no: 'kjæreste', es: 'novio/a', emoji: '💞', article: 'en' },
        ],
        [
          { no: 'Vi har to barn.', es: 'Tenemos dos hijos.' },
          { no: 'Hun er konen min.', es: 'Ella es mi esposa.' },
          { no: 'Sønnen vår heter Erik.', es: 'Nuestro hijo se llama Erik.' },
          { no: 'Har du en kjæreste?', es: '¿Tenés novia o novio?' },
        ],
      ),
      L(
        'u3l3',
        'Amigos',
        [
          { no: 'venn', es: 'amigo', emoji: '🧑‍🤝‍🧑', article: 'en' },
          { no: 'venninne', es: 'amiga', emoji: '👭', article: 'ei' },
          { no: 'sammen', es: 'juntos', emoji: '🤝' },
          { no: 'ofte', es: 'seguido / a menudo', emoji: '🔁' },
          { no: 'noen ganger', es: 'a veces', emoji: '🕐' },
          { no: 'alltid', es: 'siempre', emoji: '♾️' },
        ],
        [
          { no: 'Jeg treffer ofte venner.', es: 'Me junto con amigos seguido.' },
          { no: 'Vi er sammen i helgen.', es: 'Estamos juntos el fin de semana.' },
          { no: 'Hun er venninnen min.', es: 'Ella es mi amiga.' },
          { no: 'Noen ganger spiser vi ute.', es: 'A veces comemos afuera.' },
        ],
      ),
      L(
        'u3l4',
        'Describir personas',
        [
          { no: 'ung', es: 'joven', emoji: '🧑' },
          { no: 'gammel', es: 'viejo', emoji: '👴' },
          { no: 'morsom', es: 'divertido', emoji: '😄' },
          { no: 'snill', es: 'bueno / amable', emoji: '😇' },
          { no: 'sjenert', es: 'tímido', emoji: '🙈' },
          { no: 'rolig', es: 'tranquilo', emoji: '😌' },
        ],
        [
          { no: 'Broren min er morsom.', es: 'Mi hermano es divertido.' },
          { no: 'Hun er snill og sjenert.', es: 'Ella es buena y tímida.' },
          { no: 'Bestemoren min er gammel.', es: 'Mi abuela es vieja.' },
          { no: 'Faren min er rolig.', es: 'Mi papá es tranquilo.' },
        ],
      ),
      CHECK('u3c', 'Checkpoint: Familia y amigos'),
    ],
  },
  {
    id: 'u4',
    number: 4,
    title: 'Números y tiempo',
    subtitle: 'Contar, días, horas y meses',
    color: '#1cb0f6',
    colorDark: '#1899d6',
    colorLight: '#ddf4ff',
    textOn: 'light',
    icon: '🕐',
    grammar: {
      title: 'Contar y decir la hora',
      body:
        'Los números del 1 al 10: en, to, tre, fire, fem, seks, sju, åtte, ni, ti. Para decir tu edad usás "år": "Jeg er tretti år" (tengo treinta años).\n\nLos días y meses van en minúscula: mandag, tirsdag... januar, februar...\n\nPara la hora: "Klokka er to" (son las dos). "Klokka" también significa "el reloj". "I morgen" es mañana (el día siguiente), no "mañana" de la mañana: eso es "morgen".',
    },
    lessons: [
      L(
        'u4l1',
        'Del 1 al 10',
        [
          { no: 'en', es: 'uno', emoji: '1️⃣' },
          { no: 'to', es: 'dos', emoji: '2️⃣' },
          { no: 'tre', es: 'tres', emoji: '3️⃣' },
          { no: 'fire', es: 'cuatro', emoji: '4️⃣' },
          { no: 'fem', es: 'cinco', emoji: '5️⃣' },
          { no: 'seks', es: 'seis', emoji: '6️⃣' },
          { no: 'sju', es: 'siete', emoji: '7️⃣' },
          { no: 'åtte', es: 'ocho', emoji: '8️⃣' },
          { no: 'ni', es: 'nueve', emoji: '9️⃣' },
          { no: 'ti', es: 'diez', emoji: '🔟' },
        ],
        [
          { no: 'Jeg har to søstre.', es: 'Tengo dos hermanas.' },
          { no: 'Det koster tre kroner.', es: 'Sale tres coronas.' },
          { no: 'Vi er fem personer.', es: 'Somos cinco personas.' },
          { no: 'Hun er sju år.', es: 'Ella tiene siete años.' },
        ],
      ),
      L(
        'u4l2',
        'Los días',
        [
          { no: 'mandag', es: 'lunes', emoji: '1️⃣' },
          { no: 'tirsdag', es: 'martes', emoji: '2️⃣' },
          { no: 'onsdag', es: 'miércoles', emoji: '3️⃣' },
          { no: 'torsdag', es: 'jueves', emoji: '4️⃣' },
          { no: 'fredag', es: 'viernes', emoji: '5️⃣' },
          { no: 'lørdag', es: 'sábado', emoji: '6️⃣' },
          { no: 'søndag', es: 'domingo', emoji: '7️⃣' },
        ],
        [
          { no: 'I dag er det mandag.', es: 'Hoy es lunes.' },
          { no: 'På fredag jobber jeg.', es: 'El viernes trabajo.' },
          { no: 'Søndag er en fin dag.', es: 'El domingo es un lindo día.' },
          { no: 'Vi sees på lørdag.', es: 'Nos vemos el sábado.' },
        ],
      ),
      L(
        'u4l3',
        'La hora',
        [
          { no: 'klokka', es: 'la hora / el reloj', emoji: '⏰', article: 'ei' },
          { no: 'i dag', es: 'hoy', emoji: '📅' },
          { no: 'i morgen', es: 'mañana', emoji: '🌅' },
          { no: 'i går', es: 'ayer', emoji: '🕰️' },
          { no: 'nå', es: 'ahora', emoji: '⌛' },
          { no: 'senere', es: 'después', emoji: '⏭️' },
        ],
        [
          { no: 'Hva er klokka?', es: '¿Qué hora es?' },
          { no: 'Klokka er to.', es: 'Son las dos.' },
          { no: 'Vi sees i morgen.', es: 'Nos vemos mañana.' },
          { no: 'Jeg har ikke tid nå.', es: 'No tengo tiempo ahora.' },
        ],
      ),
      L(
        'u4l4',
        'Semanas y meses',
        [
          { no: 'uke', es: 'semana', emoji: '🗓️', article: 'ei' },
          { no: 'måned', es: 'mes', emoji: '📆', article: 'en' },
          { no: 'år', es: 'año', emoji: '🎂', article: 'et' },
          { no: 'helg', es: 'fin de semana', emoji: '🎉', article: 'ei' },
          { no: 'ferie', es: 'vacaciones', emoji: '🏖️', article: 'en' },
          { no: 'sent', es: 'tarde', emoji: '🌙' },
        ],
        [
          { no: 'Jeg har ferie i juli.', es: 'Tengo vacaciones en julio.' },
          { no: 'Uken har sju dager.', es: 'La semana tiene siete días.' },
          { no: 'Vi jobber sent i dag.', es: 'Trabajamos hasta tarde hoy.' },
          { no: 'Et år har tolv måneder.', es: 'Un año tiene doce meses.' },
        ],
      ),
      CHECK('u4c', 'Checkpoint: Números y tiempo'),
    ],
  },
  {
    id: 'u5',
    number: 5,
    title: 'La ciudad',
    subtitle: 'Lugares, transporte y direcciones',
    color: '#00cd9c',
    colorDark: '#00a87f',
    colorLight: '#d9fff5',
    textOn: 'light',
    icon: '🏙️',
    grammar: {
      title: 'Moverse por la ciudad',
      body:
        'Para preguntar dónde queda algo: "Hvor er...?" (¿Dónde está...?). Para decir "está ubicado" se usa "ligger": "Kafeen ligger i sentrum".\n\n"Gå rett fram" = seguí derecho. "Ta til venstre/høyre" = doblá a la izquierda/derecha.\n\nEn transporte: "Jeg tar bussen" (tomo el colectivo), "Jeg går" (voy caminando), "Jeg sykler" (voy en bici). Ojo: "buss" es colectivo, "trikk" es tranvía y "tog" es tren.',
    },
    lessons: [
      L(
        'u5l1',
        'Lugares',
        [
          { no: 'by', es: 'ciudad', emoji: '🏙️', article: 'en' },
          { no: 'butikk', es: 'negocio / tienda', emoji: '🏪', article: 'en' },
          { no: 'bibliotek', es: 'biblioteca', emoji: '📚', article: 'et' },
          { no: 'togstasjon', es: 'estación de tren', emoji: '🚉', article: 'en' },
          { no: 'kafé', es: 'café', emoji: '☕', article: 'en' },
          { no: 'gate', es: 'calle', emoji: '🛣️', article: 'ei' },
        ],
        [
          { no: 'Jeg bor i en stor by.', es: 'Vivo en una ciudad grande.' },
          { no: 'Biblioteket er i sentrum.', es: 'La biblioteca está en el centro.' },
          { no: 'Hvor er togstasjonen?', es: '¿Dónde está la estación de tren?' },
          { no: 'Kafeen ligger i denne gata.', es: 'El café está en esta calle.' },
        ],
      ),
      L(
        'u5l2',
        'Cómo moverse',
        [
          { no: 'buss', es: 'colectivo', emoji: '🚌', article: 'en' },
          { no: 'trikk', es: 'tranvía', emoji: '🚋', article: 'en' },
          { no: 'tog', es: 'tren', emoji: '🚆', article: 'et' },
          { no: 'bil', es: 'auto', emoji: '🚗', article: 'en' },
          { no: 'sykkel', es: 'bici', emoji: '🚲', article: 'en' },
          { no: 'gå', es: 'caminar / ir', emoji: '🚶' },
        ],
        [
          { no: 'Jeg tar bussen til byen.', es: 'Tomo el colectivo al centro.' },
          { no: 'Vi går til kafeen.', es: 'Vamos caminando al café.' },
          { no: 'Hun sykler til jobben.', es: 'Ella va en bici al trabajo.' },
          { no: 'Toget kommer klokka fem.', es: 'El tren llega a las cinco.' },
        ],
      ),
      L(
        'u5l3',
        'Direcciones',
        [
          { no: 'venstre', es: 'izquierda', emoji: '⬅️' },
          { no: 'høyre', es: 'derecha', emoji: '➡️' },
          { no: 'rett fram', es: 'derecho', emoji: '⬆️' },
          { no: 'nær', es: 'cerca', emoji: '📍' },
          { no: 'langt', es: 'lejos', emoji: '🗺️' },
          { no: 'hjørne', es: 'esquina', emoji: '📐', article: 'et' },
        ],
        [
          { no: 'Gå rett fram og ta til venstre.', es: 'Andá derecho y doblá a la izquierda.' },
          { no: 'Er det langt herfra?', es: '¿Está lejos de acá?' },
          { no: 'Butikken er på hjørnet.', es: 'El negocio está en la esquina.' },
          { no: 'Butikken er nær kafeen.', es: 'El negocio está cerca del café.' },
        ],
      ),
      L(
        'u5l4',
        'En el centro',
        [
          { no: 'sentrum', es: 'centro', emoji: '🏙️', article: 'et' },
          { no: 'åpen', es: 'abierto', emoji: '🔓' },
          { no: 'stengt', es: 'cerrado', emoji: '🔒' },
          { no: 'inngang', es: 'entrada', emoji: '🚪', article: 'en' },
          { no: 'utgang', es: 'salida', emoji: '🚪', article: 'en' },
          { no: 'kart', es: 'mapa', emoji: '🗺️', article: 'et' },
        ],
        [
          { no: 'Er butikken åpen?', es: '¿El negocio está abierto?' },
          { no: 'Biblioteket er stengt i dag.', es: 'La biblioteca está cerrada hoy.' },
          { no: 'Hvor er inngangen?', es: '¿Dónde está la entrada?' },
          { no: 'Jeg ser på kartet.', es: 'Miro el mapa.' },
        ],
      ),
      CHECK('u5c', 'Checkpoint: La ciudad'),
    ],
  },
  {
    id: 'u6',
    number: 6,
    title: 'Rutina diaria',
    subtitle: 'Tu día, del despertador a la cama',
    color: '#2b70c9',
    colorDark: '#1f5a9e',
    colorLight: '#e3f0ff',
    textOn: 'light',
    icon: '🌅',
    grammar: {
      title: 'El presente y el orden de las palabras',
      body:
        'El presente se forma casi siempre agregando -er al verbo: jobbe → jobber, lese → leser, sove → sover. Algunos son irregulares: spise → spiser, gå → går, stå → står.\n\nRegla de oro: el verbo va en segundo lugar. Si empezás con un complemento, el sujeto pasa después del verbo: "I dag jobber jeg" (hoy trabajo).\n\nLos verbos reflexivos llevan "seg": "Jeg legger meg" (me acuesto), "Jeg dusjer" (me ducho, sin reflexivo).',
    },
    lessons: [
      L(
        'u6l1',
        'La mañana',
        [
          { no: 'våkne', es: 'despertarse', emoji: '⏰' },
          { no: 'stå opp', es: 'levantarse', emoji: '🛏️' },
          { no: 'dusje', es: 'ducharse', emoji: '🚿' },
          { no: 'spise frokost', es: 'desayunar', emoji: '🍳' },
          { no: 'kle på seg', es: 'vestirse', emoji: '👕' },
          { no: 'tannbørste', es: 'cepillo de dientes', emoji: '🪥', article: 'en' },
        ],
        [
          { no: 'Jeg våkner klokka sju.', es: 'Me despierto a las siete.' },
          { no: 'Jeg dusjer før frokost.', es: 'Me ducho antes del desayuno.' },
          { no: 'Hun står opp tidlig.', es: 'Ella se levanta temprano.' },
          { no: 'Jeg pusser tennene.', es: 'Me lavo los dientes.' },
        ],
      ),
      L(
        'u6l2',
        'El trabajo',
        [
          { no: 'jobb', es: 'trabajo', emoji: '💼', article: 'en' },
          { no: 'jobbe', es: 'trabajar', emoji: '🧑‍💻' },
          { no: 'kontor', es: 'oficina', emoji: '🏢', article: 'et' },
          { no: 'møte', es: 'reunión', emoji: '📅', article: 'et' },
          { no: 'sjef', es: 'jefe', emoji: '👔', article: 'en' },
          { no: 'travel', es: 'ocupado', emoji: '🏃' },
        ],
        [
          { no: 'Jeg jobber på et kontor.', es: 'Trabajo en una oficina.' },
          { no: 'Vi har et møte klokka ni.', es: 'Tenemos una reunión a las nueve.' },
          { no: 'Sjefen min er travel.', es: 'Mi jefe está ocupado.' },
          { no: 'Hun liker jobben sin.', es: 'A ella le gusta su trabajo.' },
        ],
      ),
      L(
        'u6l3',
        'Estudiar',
        [
          { no: 'studere', es: 'estudiar', emoji: '📖' },
          { no: 'lese', es: 'leer', emoji: '📚' },
          { no: 'skrive', es: 'escribir', emoji: '✍️' },
          { no: 'lære', es: 'aprender', emoji: '🧠' },
          { no: 'lekser', es: 'tarea', emoji: '📝' },
          { no: 'prøve', es: 'prueba / examen', emoji: '📋', article: 'en' },
        ],
        [
          { no: 'Vi studerer norsk.', es: 'Estudiamos noruego.' },
          { no: 'Jeg leser en bok.', es: 'Leo un libro.' },
          { no: 'Hun skriver en melding.', es: 'Ella escribe un mensaje.' },
          { no: 'Jeg lærer nye ord.', es: 'Aprendo palabras nuevas.' },
        ],
      ),
      L(
        'u6l4',
        'La noche',
        [
          { no: 'sove', es: 'dormir', emoji: '😴' },
          { no: 'legge seg', es: 'acostarse', emoji: '🛌' },
          { no: 'kveld', es: 'noche / tarde', emoji: '🌙', article: 'en' },
          { no: 'trett', es: 'cansado', emoji: '😪' },
          { no: 'drømme', es: 'soñar', emoji: '💭' },
          { no: 'vekkerklokke', es: 'despertador', emoji: '⏰', article: 'ei' },
        ],
        [
          { no: 'Jeg legger meg klokka elleve.', es: 'Me acuesto a las once.' },
          { no: 'Barna sover allerede.', es: 'Los chicos ya duermen.' },
          { no: 'Jeg er veldig trett.', es: 'Estoy muy cansado.' },
          { no: 'Vekkerklokka ringer klokka seks.', es: 'El despertador suena a las seis.' },
        ],
      ),
      CHECK('u6c', 'Checkpoint: Rutina diaria'),
    ],
  },
  {
    id: 'u7',
    number: 7,
    title: 'Compras',
    subtitle: 'Precios, ropa y pagar',
    color: '#f5544d',
    colorDark: '#d63f39',
    colorLight: '#ffe5e3',
    textOn: 'light',
    icon: '🛍️',
    grammar: {
      title: 'Comprar sin drama',
      body:
        'Para preguntar el precio: "Hvor mye koster det?" (¿cuánto sale?). "Det er for dyrt" es "es demasiado caro"; "billig" es barato.\n\n"Jeg vil kjøpe..." = quiero comprar. "Kan jeg betale med kort?" = ¿puedo pagar con tarjeta? En Noruega casi todo se paga con tarjeta, incluso el café.\n\nLos adjetivos concuerdan con el sustantivo: en billig jakke, et billig brød, ei billig bok. En el plural suelen llevar -e: billige sko.',
    },
    lessons: [
      L(
        'u7l1',
        'Precios',
        [
          { no: 'penger', es: 'plata', emoji: '💵' },
          { no: 'pris', es: 'precio', emoji: '🏷️', article: 'en' },
          { no: 'billig', es: 'barato', emoji: '🤑' },
          { no: 'dyr', es: 'caro', emoji: '💸' },
          { no: 'koste', es: 'costar / salir', emoji: '💰' },
          { no: 'krone', es: 'corona noruega', emoji: '🇳🇴', article: 'ei' },
        ],
        [
          { no: 'Hvor mye koster det?', es: '¿Cuánto sale?' },
          { no: 'Det er for dyrt.', es: 'Es demasiado caro.' },
          { no: 'Jeg har ikke nok penger.', es: 'No tengo suficiente plata.' },
          { no: 'Det er billig!', es: '¡Es barato!' },
        ],
      ),
      L(
        'u7l2',
        'Ropa',
        [
          { no: 'klær', es: 'ropa', emoji: '👕' },
          { no: 'skjorte', es: 'camisa', emoji: '👔', article: 'ei' },
          { no: 'bukse', es: 'pantalón', emoji: '👖', article: 'ei' },
          { no: 'jakke', es: 'campera', emoji: '🧥', article: 'ei' },
          { no: 'sko', es: 'zapatos', emoji: '👟', article: 'en' },
          { no: 'genser', es: 'buzo', emoji: '🧶', article: 'en' },
        ],
        [
          { no: 'Jeg vil kjøpe en jakke.', es: 'Quiero comprar una campera.' },
          { no: 'Skjorta er for stor.', es: 'La camisa es muy grande.' },
          { no: 'Har du den i en annen størrelse?', es: '¿Lo tenés en otro talle?' },
          { no: 'Skoene er fine.', es: 'Los zapatos son lindos.' },
        ],
      ),
      L(
        'u7l3',
        'Pagar',
        [
          { no: 'kjøpe', es: 'comprar', emoji: '🛒' },
          { no: 'betale', es: 'pagar', emoji: '💳' },
          { no: 'kort', es: 'tarjeta', emoji: '💳', article: 'et' },
          { no: 'kontant', es: 'efectivo', emoji: '💵' },
          { no: 'kvittering', es: 'recibo', emoji: '🧾', article: 'en' },
          { no: 'tilbud', es: 'oferta', emoji: '🏷️', article: 'et' },
        ],
        [
          { no: 'Kan jeg betale med kort?', es: '¿Puedo pagar con tarjeta?' },
          { no: 'Jeg betaler kontant.', es: 'Pago en efectivo.' },
          { no: 'Kan jeg få kvitteringen?', es: '¿Me das el recibo?' },
          { no: 'Det er et godt tilbud.', es: 'Es una buena oferta.' },
        ],
      ),
      L(
        'u7l4',
        'En el negocio',
        [
          { no: 'størrelse', es: 'talle', emoji: '📏', article: 'en' },
          { no: 'prøverom', es: 'probador', emoji: '🚪', article: 'et' },
          { no: 'hjelp', es: 'ayuda', emoji: '🙋', article: 'ei' },
          { no: 'finne', es: 'encontrar', emoji: '🔍' },
          { no: 'kasse', es: 'caja', emoji: '🧾', article: 'ei' },
          { no: 'pose', es: 'bolsa', emoji: '🛍️', article: 'en' },
          { no: 'utsolgt', es: 'agotado', emoji: '❌' },
        ],
        [
          { no: 'Hvor er prøverommet?', es: '¿Dónde está el probador?' },
          { no: 'Jeg finner ikke størrelsen min.', es: 'No encuentro mi talle.' },
          { no: 'Er den utsolgt?', es: '¿Está agotado?' },
          { no: 'Trenger du en pose?', es: '¿Necesitás una bolsa?' },
        ],
      ),
      CHECK('u7c', 'Checkpoint: Compras'),
    ],
  },
  {
    id: 'u8',
    number: 8,
    title: 'Clima y viajes',
    subtitle: 'Lluvia, fiordos y maletas',
    color: '#38bdf8',
    colorDark: '#0e94cc',
    colorLight: '#e0f6ff',
    textOn: 'light',
    icon: '🏔️',
    grammar: {
      title: 'Hablar del clima y de viajes',
      body:
        'Para el clima se usa "det": "Det regner" (llueve), "Det snør" (nieva), "Det er kaldt" (hace frío). No hay un sujeto escondido: "det" es el sujeto.\n\nLas estaciones con "om": om sommeren (en verano), om vinteren (en invierno). "Vår" es primavera y también "nuestro"; el contexto decide.\n\nPara planes: "skal" expresa futuro/plan ("Jeg skal reise"), "vil" expresa querer ("Jeg vil reise"). ¡No son intercambiables!',
    },
    lessons: [
      L(
        'u8l1',
        'El clima',
        [
          { no: 'vær', es: 'clima', emoji: '🌤️', article: 'et' },
          { no: 'sol', es: 'sol', emoji: '☀️', article: 'ei' },
          { no: 'regn', es: 'lluvia', emoji: '🌧️', article: 'et' },
          { no: 'snø', es: 'nieve', emoji: '❄️', article: 'en' },
          { no: 'vind', es: 'viento', emoji: '💨', article: 'en' },
          { no: 'kald', es: 'frío', emoji: '🥶' },
        ],
        [
          { no: 'Det regner i dag.', es: 'Hoy llueve.' },
          { no: 'Det er kaldt ute.', es: 'Hace frío afuera.' },
          { no: 'Sola skinner.', es: 'El sol brilla.' },
          { no: 'Det snør om vinteren.', es: 'Nieva en invierno.' },
        ],
      ),
      L(
        'u8l2',
        'Estaciones',
        [
          { no: 'sommer', es: 'verano', emoji: '☀️', article: 'en' },
          { no: 'vinter', es: 'invierno', emoji: '❄️', article: 'en' },
          { no: 'vår', es: 'primavera', emoji: '🌱', article: 'en' },
          { no: 'høst', es: 'otoño', emoji: '🍂', article: 'en' },
          { no: 'varm', es: 'caluroso', emoji: '🔥' },
          { no: 'lys', es: 'claro / luz', emoji: '💡' },
        ],
        [
          { no: 'Om sommeren er det varmt.', es: 'En verano hace calor.' },
          { no: 'Om vinteren er det mørkt.', es: 'En invierno está oscuro.' },
          { no: 'Jeg liker høsten.', es: 'Me gusta el otoño.' },
          { no: 'Om våren kommer sola.', es: 'En primavera vuelve el sol.' },
        ],
      ),
      L(
        'u8l3',
        'Viajar',
        [
          { no: 'reise', es: 'viajar', emoji: '✈️' },
          { no: 'billett', es: 'pasaje', emoji: '🎫', article: 'en' },
          { no: 'fly', es: 'avión', emoji: '✈️', article: 'et' },
          { no: 'hotell', es: 'hotel', emoji: '🏨', article: 'et' },
          { no: 'bagasje', es: 'equipaje', emoji: '🧳', article: 'en' },
          { no: 'pass', es: 'pasaporte', emoji: '🛂', article: 'et' },
        ],
        [
          { no: 'Jeg vil reise til Norge.', es: 'Quiero viajar a Noruega.' },
          { no: 'Vi kjøper billetter i morgen.', es: 'Compramos pasajes mañana.' },
          { no: 'Flyet går klokka seks.', es: 'El avión sale a las seis.' },
          { no: 'Har du passet ditt?', es: '¿Tenés tu pasaporte?' },
        ],
      ),
      L(
        'u8l4',
        'En la naturaleza',
        [
          { no: 'fjell', es: 'montaña', emoji: '⛰️', article: 'et' },
          { no: 'sjø', es: 'mar', emoji: '🌊', article: 'en' },
          { no: 'skog', es: 'bosque', emoji: '🌲', article: 'en' },
          { no: 'elv', es: 'río', emoji: '🏞️', article: 'ei' },
          { no: 'strand', es: 'playa', emoji: '🏖️', article: 'ei' },
          { no: 'tur', es: 'excursión / paseo', emoji: '🥾', article: 'en' },
        ],
        [
          { no: 'Vi går på fjellet.', es: 'Vamos a la montaña.' },
          { no: 'Sjøen er kald.', es: 'El mar está frío.' },
          { no: 'Skogen er grønn om sommeren.', es: 'El bosque es verde en verano.' },
          { no: 'Vi tar en tur i skogen.', es: 'Hacemos una excursión por el bosque.' },
        ],
      ),
      CHECK('u8c', 'Checkpoint: Clima y viajes'),
    ],
  },
  {
    id: 'u9',
    number: 9,
    title: 'Salud y emociones',
    subtitle: 'Cómo te sentís y cómo te duele',
    color: '#ff86d0',
    colorDark: '#d964ac',
    colorLight: '#ffe4f4',
    textOn: 'light',
    icon: '💚',
    grammar: {
      title: 'Sentirse y doler',
      body:
        'Para preguntar cómo está alguien: "Hvordan føler du deg?" (¿cómo te sentís?). La respuesta: "Jeg føler meg..." o directamente "Jeg er glad/trist/sliten".\n\nPara el dolor se usa "å ha vondt i" + parte del cuerpo en forma definida: "Jeg har vondt i hodet" (me duele la cabeza), "i hånden" (la mano), "i ryggen" (la espalda).\n\n"Ta det med ro" es una frase muy noruega: tomátelo con calma. Y "koselig" es esa sensación cálida y acogedora que les encanta.',
    },
    lessons: [
      L(
        'u9l1',
        'Estados',
        [
          { no: 'glad', es: 'contento', emoji: '😄' },
          { no: 'trist', es: 'triste', emoji: '😢' },
          { no: 'sint', es: 'enojado', emoji: '😠' },
          { no: 'sliten', es: 'cansado', emoji: '😮‍💨' },
          { no: 'stresset', es: 'estresado', emoji: '😵' },
          { no: 'rolig', es: 'tranquilo', emoji: '😌' },
        ],
        [
          { no: 'Hvordan føler du deg?', es: '¿Cómo te sentís?' },
          { no: 'Jeg er litt sliten.', es: 'Estoy un poco cansado.' },
          { no: 'Hun er glad i dag.', es: 'Ella está contenta hoy.' },
          { no: 'Ta det med ro!', es: '¡Tomátelo con calma!' },
        ],
      ),
      L(
        'u9l2',
        'El cuerpo',
        [
          { no: 'hode', es: 'cabeza', emoji: '🤕', article: 'et' },
          { no: 'hånd', es: 'mano', emoji: '✋', article: 'ei' },
          { no: 'fot', es: 'pie', emoji: '🦶', article: 'en' },
          { no: 'øye', es: 'ojo', emoji: '👁️', article: 'et' },
          { no: 'hjerte', es: 'corazón', emoji: '❤️', article: 'et' },
          { no: 'rygg', es: 'espalda', emoji: '🔙', article: 'en' },
        ],
        [
          { no: 'Jeg har vondt i hodet.', es: 'Me duele la cabeza.' },
          { no: 'Hun har vondt i ryggen.', es: 'Le duele la espalda.' },
          { no: 'Hjertet mitt slår fort.', es: 'Mi corazón late rápido.' },
          { no: 'Har du vondt i hånden?', es: '¿Te duele la mano?' },
        ],
      ),
      L(
        'u9l3',
        'En el doctor',
        [
          { no: 'lege', es: 'médico', emoji: '🧑‍⚕️', article: 'en' },
          { no: 'syk', es: 'enfermo', emoji: '🤒' },
          { no: 'frisk', es: 'sano', emoji: '💪' },
          { no: 'medisin', es: 'remedio', emoji: '💊', article: 'en' },
          { no: 'sykehus', es: 'hospital', emoji: '🏥', article: 'et' },
          { no: 'avtale', es: 'cita / turno', emoji: '📅', article: 'en' },
        ],
        [
          { no: 'Jeg er syk i dag.', es: 'Estoy enfermo hoy.' },
          { no: 'Jeg trenger en lege.', es: 'Necesito un médico.' },
          { no: 'Hun tar medisin.', es: 'Ella toma un remedio.' },
          { no: 'Jeg har en avtale klokka ti.', es: 'Tengo un turno a las diez.' },
        ],
      ),
      L(
        'u9l4',
        'Sentimientos',
        [
          { no: 'føle', es: 'sentir', emoji: '💭' },
          { no: 'redd', es: 'asustado', emoji: '😨' },
          { no: 'overrasket', es: 'sorprendido', emoji: '😲' },
          { no: 'stolt', es: 'orgulloso', emoji: '😌' },
          { no: 'heldig', es: 'afortunado', emoji: '🍀' },
          { no: 'kjedelig', es: 'aburrido', emoji: '😑' },
        ],
        [
          { no: 'Jeg er stolt av deg.', es: 'Estoy orgulloso de vos.' },
          { no: 'Hun er redd for hunder.', es: 'Ella les tiene miedo a los perros.' },
          { no: 'Det var overraskende!', es: '¡Fue sorprendente!' },
          { no: 'Det er kjedelig å vente.', es: 'Es aburrido esperar.' },
        ],
      ),
      CHECK('u9c', 'Checkpoint: Salud y emociones'),
    ],
  },
  {
    id: 'u10',
    number: 10,
    title: 'Cultura y futuro',
    subtitle: 'Noruega, planes y despedida',
    color: '#ffc800',
    colorDark: '#e0af00',
    colorLight: '#fff7d6',
    textOn: 'dark',
    icon: '🇳🇴',
    grammar: {
      title: 'Planes, modales y la vida noruega',
      body:
        'Los verbos modales van seguidos del infinitivo sin "å": "Jeg vil lære" (quiero aprender), "Jeg skal reise" (voy a viajar), "Jeg kan komme" (puedo venir), "Jeg må øve" (tengo que practicar).\n\n"Fordi" introduce una explicación: "Jeg lærer norsk fordi jeg liker språket".\n\nPara felicitar: "Gratulerer med dagen!" es feliz cumpleaños. "Lykke til!" es buena suerte. Y "koselig" describe ese plan tranquilo y acogedor que tanto valoran en Noruega.',
    },
    lessons: [
      L(
        'u10l1',
        'Noruega',
        [
          { no: 'fjord', es: 'fiordo', emoji: '🏔️', article: 'en' },
          { no: 'nordmann', es: 'noruego (persona)', emoji: '🧑', article: 'en' },
          { no: 'språk', es: 'idioma', emoji: '🗣️', article: 'et' },
          { no: 'kultur', es: 'cultura', emoji: '🎭', article: 'en' },
          { no: 'historie', es: 'historia', emoji: '📜', article: 'ei' },
          { no: 'konge', es: 'rey', emoji: '👑', article: 'en' },
        ],
        [
          { no: 'Norge er kjent for fjordene.', es: 'Noruega es conocida por los fiordos.' },
          { no: 'Jeg lærer norsk fordi jeg liker språket.', es: 'Aprendo noruego porque me gusta el idioma.' },
          { no: 'Kongen bor i Oslo.', es: 'El rey vive en Oslo.' },
          { no: 'Norsk kultur er interessant.', es: 'La cultura noruega es interesante.' },
        ],
      ),
      L(
        'u10l2',
        'Planes',
        [
          { no: 'skal', es: 'voy a (futuro)', hint: 'jeg skal reise = voy a viajar' },
          { no: 'vil', es: 'quiero', hint: 'jeg vil lære = quiero aprender' },
          { no: 'kan', es: 'puedo' },
          { no: 'må', es: 'tengo que' },
          { no: 'snart', es: 'pronto', emoji: '⏳' },
          { no: 'aldri', es: 'nunca', emoji: '🚫' },
        ],
        [
          { no: 'Jeg skal reise til Norge.', es: 'Voy a viajar a Noruega.' },
          { no: 'Jeg vil lære mer norsk.', es: 'Quiero aprender más noruego.' },
          { no: 'Vi må øve hver dag.', es: 'Tenemos que practicar todos los días.' },
          { no: 'Jeg kan ikke komme i dag.', es: 'No puedo venir hoy.' },
        ],
      ),
      L(
        'u10l3',
        'Tecnología',
        [
          { no: 'telefon', es: 'teléfono', emoji: '📱', article: 'en' },
          { no: 'datamaskin', es: 'computadora', emoji: '💻', article: 'ei' },
          { no: 'internett', es: 'internet', emoji: '🌐', article: 'et' },
          { no: 'melding', es: 'mensaje', emoji: '💬', article: 'ei' },
          { no: 'app', es: 'app', emoji: '📲', article: 'en' },
          { no: 'bilde', es: 'foto', emoji: '📸', article: 'et' },
        ],
        [
          { no: 'Jeg sender en melding.', es: 'Mando un mensaje.' },
          { no: 'Internett er tregt.', es: 'Internet está lento.' },
          { no: 'Kan du ta et bilde?', es: '¿Podés sacar una foto?' },
          { no: 'Jeg lærer norsk med en app.', es: 'Aprendo noruego con una app.' },
        ],
      ),
      L(
        'u10l4',
        'Despedida',
        [
          { no: 'lykke til', es: 'buena suerte', emoji: '🍀' },
          { no: 'gratulerer', es: 'felicitaciones', emoji: '🎉' },
          { no: 'velkommen', es: 'bienvenido', emoji: '👋' },
          { no: 'koselig', es: 'acogedor / lindo', emoji: '🕯️' },
          { no: 'viktig', es: 'importante', emoji: '❗' },
          { no: 'framtid', es: 'futuro', emoji: '🔮', article: 'ei' },
        ],
        [
          { no: 'Lykke til med norsken!', es: '¡Mucha suerte con el noruego!' },
          { no: 'Gratulerer med dagen!', es: '¡Feliz cumpleaños!' },
          { no: 'Velkommen til Norge!', es: '¡Bienvenido a Noruega!' },
          { no: 'Norsken er viktig for framtiden min.', es: 'El noruego es importante para mi futuro.' },
        ],
      ),
      CHECK('u10c', 'Checkpoint: Cultura y futuro'),
    ],
  },
]

export const flatLessons: FlatLesson[] = curriculum.flatMap((unit, unitIndex) =>
  unit.lessons.map((lesson, lessonIndex) => ({
    lesson,
    unit,
    unitIndex,
    lessonIndex,
    globalIndex: 0,
  })),
).map((item, globalIndex) => ({ ...item, globalIndex }))

export const lessonById = new Map(flatLessons.map((l) => [l.lesson.id, l]))

export const allVocab: Vocab[] = curriculum.flatMap((u) =>
  u.lessons.flatMap((l) => l.vocab),
)

export const allSentences: Sentence[] = curriculum.flatMap((u) =>
  u.lessons.flatMap((l) => l.sentences),
)

export const vocabByNo = new Map<string, Vocab>()
for (const v of allVocab) {
  if (!vocabByNo.has(v.no)) vocabByNo.set(v.no, v)
}

export const totalLessons = flatLessons.length

export function unitVocab(unit: Unit): Vocab[] {
  return unit.lessons.flatMap((l) => l.vocab)
}

export function unitSentences(unit: Unit): Sentence[] {
  return unit.lessons.flatMap((l) => l.sentences)
}

export function getNextLessonId(completed: Record<string, unknown>): string {
  for (const item of flatLessons) {
    if (!completed[item.lesson.id]) return item.lesson.id
  }
  return flatLessons[flatLessons.length - 1].lesson.id
}

export function isLessonUnlocked(
  lessonId: string,
  completed: Record<string, unknown>,
): boolean {
  const idx = flatLessons.findIndex((l) => l.lesson.id === lessonId)
  if (idx <= 0) return true
  const previous = flatLessons[idx - 1]
  return Boolean(completed[previous.lesson.id])
}
