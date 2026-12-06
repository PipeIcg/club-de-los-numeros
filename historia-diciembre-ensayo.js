'use strict';
// Cuatro preguntas originales por sección, independientes de la práctica.
const decemberExamBank={
mapas:[
['Para ver los límites entre Chile, Perú y Argentina, ¿cuál es el mapa más apropiado?','Mapa político','Mapa físico','Reloj','Calendario','El mapa político muestra los límites entre países.'],
['Si quieres localizar ríos y cordilleras, ¿qué tipo de mapa te sirve mejor?','Mapa físico','Mapa político de fronteras','Plano de una casa','Lista de compras','Los ríos y cordilleras son características naturales.'],
['¿Cómo se llama la representación plana del mundo?','Planisferio','Globo terráqueo','Brújula','Termómetro','El planisferio representa el mundo sobre una superficie plana.'],
['¿Qué representación permite observar una forma semejante a la esfera terrestre?','Globo terráqueo','Plano de una ciudad','Mapa político en papel','Rosa de los vientos','El globo terráqueo es una representación esférica.']],
chile:[
['¿En qué parte de América está Chile continental?','América del Sur','América del Norte','Europa','África','Chile continental se encuentra en América del Sur.'],
['¿Qué país se ubica al norte de Chile?','Perú','España','Canadá','Uruguay','Perú limita con Chile por el norte.'],
['¿Qué océano se encuentra junto a la costa occidental de Chile continental?','Pacífico','Atlántico','Índico','Ártico','La costa occidental de Chile continental está junto al Pacífico.'],
['¿Cuál descripción corresponde a Chile continental en el mapa?','Un territorio largo y angosto','Un territorio redondo','Un cuadrado muy ancho','Un territorio sin costa','Chile continental se extiende de norte a sur y es angosto.']],
mundo:[
['En el modelo aprendido, ¿qué lista contiene únicamente continentes?','América, África y Oceanía','Pacífico, África y Atlántico','Índico, Asia y Austral','Atlántico, Pacífico y Ártico','América, África y Oceanía son continentes.'],
['¿Cuál de estas opciones nombra un océano?','Atlántico','Europa','Asia','Antártica','El Atlántico es un océano.'],
['¿Cuál es el océano de mayor extensión?','Pacífico','Ártico','Índico','Atlántico','El Pacífico es el océano más grande.'],
['¿Qué gran masa de agua rodea la Antártica?','Océano Austral','Mar Mediterráneo','Océano Atlántico norte','Mar Caribe','El océano Austral rodea el continente antártico.']],
orientacion:[
['En el plano, ¿qué lugar está al norte del dormitorio?','El baño','El comedor','El jardín','El sur','El baño se encuentra arriba del dormitorio; la flecha norte apunta hacia arriba.'],
['En el plano, si partes del dormitorio y avanzas hacia el este, ¿a dónde llegas?','Al comedor','Al jardín','Al baño','Al océano','El comedor está a la derecha, al este del dormitorio.'],
['Si miras hacia el sur y giras en dirección contraria, ¿hacia dónde miras?','Hacia el norte','Hacia el este','Hacia el oeste','Hacia abajo','Norte y sur son puntos opuestos.'],
['¿Qué observación puede ayudarnos a reconocer el este aproximadamente?','Ver por dónde aparece el Sol','Mirar directamente el Sol','Buscar siempre un río','Contar los edificios','El Sol aparece aproximadamente por el este; su posición exacta varía.']],
paisajes:[
['¿Qué conjunto contiene solo elementos naturales?','Río, volcán y bosque','Puente, calle y escuela','Casa, río y edificio','Puerto, carretera y puente','Ríos, volcanes y bosques forman parte de la naturaleza.'],
['¿Qué construcción es un elemento cultural?','Una escuela','Un lago','Un cerro','Un volcán','La escuela es construida por personas.'],
['En un valle con una carretera, ¿qué elemento ha sido construido por personas?','La carretera','El valle','Una nube','Una montaña','La carretera es un elemento cultural.'],
['¿Qué puede ocurrir cuando una comunidad construye un puente?','Se modifica el paisaje','Desaparecen obligatoriamente todos los árboles','El paisaje deja de existir','La montaña se convierte en mar','Construir un puente transforma parte del paisaje.']],
zonas:[
['¿Qué zona se asocia con el desierto de Atacama?','Zona norte','Zona central','Zona sur','Zona austral','El desierto de Atacama está en el norte de Chile.'],
['¿Qué zona tiene muchos valles y actividades agrícolas?','Zona central','Zona austral exclusivamente','Océano Pacífico','Antártica','En la zona central existen valles y actividades agrícolas.'],
['¿Qué zona se reconoce por muchos bosques, lagos y volcanes?','Zona sur','Norte Grande','Zona central únicamente','Océano Atlántico','En la zona sur hay numerosos bosques, lagos y volcanes.'],
['¿Cuál afirmación sobre la zona austral es adecuada?','Tiene paisajes variados, con zonas frías y lluviosas y otras más secas','Toda la zona es un desierto cálido','Nunca llueve ni nieva','Su clima es idéntico en todos sus lugares','El clima austral varía entre sus distintos sectores.']],
pueblos:[
['¿Cuál de estos pueblos tiene territorios tradicionales en el altiplano andino?','Aymara','Rapa Nui','Mapuche exclusivamente','Yagán','El pueblo aymara se relaciona con el altiplano andino.'],
['¿Qué pueblo se relaciona con los moáis?','Rapa Nui','Diaguita','Aymara','Chango','Los moáis son parte del patrimonio del pueblo rapa nui.'],
['¿Dónde se desarrolló la cultura diaguita estudiada?','En el norte, especialmente el Norte Chico','Solamente en la Antártica','En el océano Atlántico','En Europa','La cultura diaguita se desarrolló en el norte de Chile, especialmente el Norte Chico.'],
['¿Qué sabemos sobre los pueblos originarios?','Muchas comunidades existen en la actualidad y tienen culturas diversas','Todos desaparecieron','Todos tienen las mismas tradiciones','Solo existen en museos','Muchas comunidades originarias están presentes hoy y son diversas.']],
migracion:[
['¿Qué hace una persona que inmigra a Chile?','Llega a vivir a Chile desde otro país','Visita una plaza de su ciudad','Mira una fotografía de Chile','Hace un viaje por un día sin residir','Inmigrar es llegar a vivir a un país distinto del de origen.'],
['¿Cuál es un ejemplo de intercambio cultural?','Compartir una receta familiar con vecinos','Prohibir que alguien cuente sus historias','Burlarse de un idioma','Excluir a un compañero','Compartir recetas y tradiciones permite aprender de otras personas.'],
['Si llega un compañero de otro país, ¿cómo puedes recibirlo?','Invitarlo a participar y escucharlo','Dejarlo fuera de los juegos','Imitar su forma de hablar para burlarse','Decidir que no puede tener amigos','La inclusión y la escucha muestran respeto.'],
['¿Qué pueden compartir las personas inmigrantes?','Conocimientos, música y costumbres','Solo una comida idéntica','Ninguna historia','Únicamente mapas','Las personas pueden aportar experiencias y conocimientos diversos.']],
imagenes:[
['En la ilustración A, ¿qué elementos naturales distingues?','Montañas, suelo y cactus','Edificios y calle','Un puente y una escuela','Solamente automóviles','La escena A muestra montañas, suelo seco y cactus.'],
['En la ilustración B, ¿cuál es un elemento construido por personas?','Un edificio','El cielo','Una nube','Una montaña natural','Los edificios son construidos por personas.'],
['¿Qué escena muestra una ciudad?','La escena B','La escena A','Ambas son océanos','Ninguna tiene elementos visibles','En B se observan casas, edificios y una calle.'],
['Al comparar ambas escenas, ¿qué diferencia observas?','A tiene un paisaje árido y B muestra construcciones urbanas','A muestra muchos edificios y B no tiene ninguno','Ambas muestran únicamente ríos','B no ha sido modificada por personas','A representa un paisaje seco y B una ciudad.']],
lectura:[
['En la lectura del ensayo, ¿qué visitó Elisa primero?','Un valle de la zona central','Un glaciar austral','Un bosque del norte','Una ciudad europea','El primer párrafo indica que visitó un valle de la zona central.'],
['¿Qué observó Elisa después en el sur?','Un lago y un bosque','Un desierto sin plantas','Una pirámide','Un puerto de otro planeta','El segundo párrafo menciona un lago y un bosque.'],
['¿Qué hicieron las personas que conoció durante su viaje?','Compartieron relatos y canciones','Destruyeron los árboles','Prohibieron conversar','Cerraron todos los caminos','El texto dice que compartieron relatos y canciones.'],
['¿Qué idea resume mejor la lectura?','Chile tiene paisajes y culturas diversas que podemos respetar','Todos los lugares de Chile son iguales','Nadie debe compartir sus tradiciones','Solo existen paisajes urbanos','El viaje muestra diversidad natural y cultural y la importancia de respetarla.']]
};
const decemberExamReading='Elisa viajó con su familia por Chile. Primero conoció un valle de la zona central, donde observó campos y una pequeña ciudad.\n\nDespués llegó al sur y caminó cerca de un lago y un bosque. Durante el viaje, algunas personas compartieron relatos y canciones. Elisa comprendió que existen paisajes y culturas diversas, y que es importante respetarlas.';
