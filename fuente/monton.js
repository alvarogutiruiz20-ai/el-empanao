/* Versión Montón. Una pregunta por línea:
   pack|tipo|pregunta|pregunta parecida para el chopped (se puede dejar vacía)
   Pack: C colegas, K picante, B cosas de bar, A Andalucía.
   Tipo «gente»: se contesta eligiendo a alguien de la partida. */
const MONTON=`
C|gente|¿Quién de aquí acabaría antes en el calabozo?|¿Quién de aquí sería mejor policía?
C|gente|¿Quién de aquí llega siempre tarde?|¿Quién de aquí llega siempre el primero?
C|gente|¿Quién de aquí se pierde con el GPS puesto?|¿Quién de aquí se orienta mejor?
C|gente|¿Quién de aquí se casa el primero?|¿Quién de aquí no se casa nunca?
C|gente|¿Quién de aquí lloraría viendo una de Disney?|¿Quién de aquí no llora ni cortando cebolla?
C|gente|¿Quién de aquí sobreviviría menos en una isla desierta?|¿Quién de aquí sobreviviría más en una isla desierta?
C|gente|¿A quién de aquí le pedirías que te guardara un secreto?|¿Quién de aquí no sabe guardar un secreto?
C|gente|¿Quién de aquí tarda más en contestar los mensajes?|¿Quién de aquí contesta en dos segundos?
C|gente|¿Quién de aquí tiene peor pronto?|¿Quién de aquí tiene más paciencia?
C|gente|¿Quién de aquí se queda dormido en cualquier sitio?|¿Quién de aquí duerme menos?
C|gente|¿Quién de aquí acabará siendo rico?|¿Quién de aquí se gastaría un millón en una semana?
C|gente|¿Quién de aquí se escaquea a la hora de pagar?|¿Quién de aquí invita más?
C|gente|¿Quién de aquí le escribiría a su ex borracho?|¿Quién de aquí se lleva mejor con sus ex?
C|gente|¿Quién de aquí conduce peor?|¿Quién de aquí es mejor copiloto?
C|gente|¿Quién de aquí se creería una noticia falsa?|¿Quién de aquí miente mejor?
C|gente|¿Quién de aquí se queda el último en la fiesta?|¿Quién de aquí se va sin despedirse?
C|gente|¿Quién de aquí se ríe de sus propios chistes?|¿Quién de aquí cuenta mejor los chistes?
C|gente|¿Quién de aquí saldría en un «reality»?|¿Quién de aquí ganaría «Pasapalabra»?
C|gente|¿Quién de aquí tiene el móvil más guarro por dentro?|¿Quién de aquí tiene la habitación más ordenada?
C|gente|¿Quién de aquí se comería lo que se ha caído al suelo?|¿Quién de aquí es más escrupuloso?
C|gente|¿Quién de aquí se haría un tatuaje sin pensarlo?|¿Quién de aquí se desmayaría haciéndose un tatuaje?
C|gente|¿Quién de aquí cantaría el primero en un karaoke?|¿Quién de aquí canta mejor?
C|gente|¿Quién de aquí está más empanao ahora mismo?|¿Quién de aquí es más listo?
C|gente|¿Quién de aquí se dejaría el fuego encendido?|¿Quién de aquí cocina mejor?
C|cosa|Di algo que siempre se le olvida a alguien del grupo.|Di algo que siempre lleva encima alguien del grupo.
C|cosa|Di una excusa para no salir esta noche.|Di una excusa para llegar tarde al trabajo.
C|cosa|Di algo que se pone en el grupo de WhatsApp todas las semanas.|Di algo que se pone en un cartel de «Se vende».
C|cosa|Di algo que te llevas a un viaje de fin de semana.|Di algo que te llevas a un entierro.
C|cosa|Di algo que te llevas a la playa.|Di algo que hay en un hospital.
C|cosa|Di algo que te da vergüenza comprar.|Di algo que compras todas las semanas.
C|cosa|Di algo que haces cuando no hay nadie en casa.|Di algo que haces en misa.
C|cosa|Di lo primero que haces al despertarte.|Di lo último que haces antes de dormirte.
C|cosa|Di algo que mirarías en el móvil de otro.|Di algo que mirarías en un piso antes de alquilarlo.
C|cosa|Di algo que se rompe en todas las mudanzas.|Di algo que se rompe en un corazón roto.
C|sitio|Di un sitio para irse de viaje con los colegas.|Di un sitio para irse de luna de miel.
C|sitio|Di el sitio donde peor se pasa un lunes por la mañana.|Di el sitio donde mejor se pasa un domingo.
C|comida|Di lo que se pide cuando nadie quiere cocinar.|Di lo que cenan los niños en un cumpleaños.
C|num|¿A qué hora es ya demasiado tarde para mandar un mensaje? Di solo la hora.|¿A qué hora se desayuna un domingo? Di solo la hora.
C|num|¿Cuántas alarmas hacen falta para levantarse?|¿Cuántas veces al día se lava uno los dientes?
C|num|¿Cuántos días aguanta una toalla sin lavar?|¿Cuántos días dura una resaca mala?
K|gente|¿Quién de aquí ha ligado más este año?|¿Quién de aquí lleva más tiempo sin mojar?
K|gente|¿Quién de aquí se enamora en una noche?|¿Quién de aquí huye por la mañana sin despedirse?
K|gente|¿Quién de aquí manda más nudes?|¿Quién de aquí es más de cartas de amor?
K|gente|¿Quién de aquí se liaría con su ex esta misma noche?|¿Quién de aquí tiene los ex más guapos?
K|gente|¿Quién de aquí hace más ruido en la cama?|¿Quién de aquí ronca más?
K|gente|¿Quién de aquí tiene más peligro con dos copas?|¿Quién de aquí aguanta mejor el alcohol?
K|gente|¿A quién de aquí le han pillado en plena faena?|¿Quién de aquí ha pillado a sus padres?
K|gente|¿Quién de aquí besa mejor? A ojo.|¿Quién de aquí da mejores abrazos?
K|gente|¿Quién de aquí tiene los gustos más raros?|¿Quién de aquí es más clásico?
K|gente|¿Quién de aquí se abriría un OnlyFans?|¿Quién de aquí se metería a cura o a monja?
K|sitio|Di un sitio raro donde la gente lo hace.|Di un sitio donde te quedarías dormido.
K|sitio|Di el peor sitio para que te pillen en pelotas.|Di el mejor sitio para bañarse en pelotas.
K|sitio|¿Dónde se liga más?|¿Dónde no te gustaría despertarte?
K|sitio|Di un sitio para una primera cita.|Di un sitio para dejar a alguien.
K|cosa|Di algo que corta el rollo en plena faena.|Di algo que corta la digestión.
K|cosa|Di algo que hay en la mesita de noche de cualquiera.|Di algo que hay en la mesita de noche de tu abuela.
K|cosa|Di algo que la gente se pone para ligar.|Di algo que la gente se pone para estar en casa.
K|cosa|Di algo que se puede usar como juguete y no lo es.|Di algo que usan los bebés para jugar.
K|cosa|Di algo que nunca hay que decir en la cama.|Di algo que nunca hay que decir en una entrevista de trabajo.
K|cosa|Di algo que la gente finge.|Di algo que la gente exagera en el currículum.
K|cosa|Di una prenda que quita las ganas.|Di una prenda que te regala tu madre.
K|cosa|Di algo que huele a rollo de una noche.|Di algo que huele a hospital.
K|cosa|Di algo que miras el primer día en casa de un ligue.|Di algo que miras antes de comprar un coche.
K|cosa|Di algo que se unta.|Di algo que se unta en una tostada.
K|cosa|Di una parte del cuerpo que no es sexy, pero a alguien le pone.|Di una parte del cuerpo que duele al hacer deporte.
K|cosa|Di algo que está mejor duro que blando.|Di algo que está mejor blando que duro.
K|cosa|Di algo que entra mejor mojado.|Di algo que se moja en el café.
K|cosa|Di una excusa para no quedarte a dormir en casa de un ligue.|Di una excusa para no ir a clase.
K|cosa|Di una red flag en una primera cita.|Di algo que hace un perro cuando está contento.
K|famoso|Di un famoso o famosa con quien te irías a la cama.|Di un famoso o famosa a quien le darías las llaves de tu casa.
K|famoso|Di el famoso o la famosa que más liga de España.|Di el famoso o la famosa que más ha mentido en España.
K|famoso|Di un personaje de dibujos que está bueno.|Di un personaje de dibujos que da miedo.
K|animal|Di un animal que suena a mote de cama.|Di un animal que suena a insulto.
K|num|¿Cuántos minutos dura un polvo normal? Sin fliparse.|¿Cuántos minutos dura una ducha normal?
K|num|¿En qué cita hay que acostarse? Di el número.|¿Cuántas citas hacen falta para presentar a los padres?
K|num|¿Con qué edad se pierde la virginidad de media?|¿Con qué edad se saca la gente el carné de media?
K|num|¿Cuántos exnovios o exnovias son ya demasiados?|¿Cuántos gatos son ya demasiados?
K|comida|Di una comida que se usa en la cama.|Di una comida que da gases.
K|bebida|Di una bebida para ligar.|Di una bebida para dormir.
K|cosa|Di un regalo de San Valentín cutre.|Di un regalo para un abuelo.
B|bebida|Di una bebida para empezar la noche.|Di una bebida para la resaca.
B|bebida|Di una marca de cerveza.|Di una marca de agua.
B|bebida|Di con qué se mezcla el ron.|Di con qué se mezcla el café.
B|bebida|Di un chupito que no hay que pedir nunca.|Di algo que se bebe cuando tienes fiebre.
B|bebida|Di un refresco.|Di una marca de detergente.
B|comida|Di una tapa de cualquier bar.|Di algo que se come en un cine.
B|comida|Di lo que se come a las seis de la mañana al salir de fiesta.|Di lo que se come en Navidad.
B|comida|Di un ingrediente de una hamburguesa.|Di un ingrediente de una paella.
B|comida|Di un ingrediente que no debería llevar una pizza.|Di un ingrediente que lleva toda pizza.
B|comida|Di un sabor de helado.|Di un sabor de pasta de dientes.
B|comida|Di una chuchería.|Di algo que le pones a una ensalada.
B|comida|Di una fruta de verano.|Di una fruta que siempre se queda en el frutero.
B|comida|Di algo que siempre hay en la nevera.|Di algo que siempre hay en un botiquín.
B|comida|Di algo que siempre está rancio en la despensa.|Di algo que le echas a los pájaros.
B|comida|Di una salsa.|Di algo que manchas y no sale.
B|comida|Di algo que se empana.|Di algo que se come con cuchara.
B|cosa|Di algo que hay en el váter de un bar.|Di algo que hay en el váter de tu casa.
B|cosa|Di algo que se pierde de fiesta.|Di algo que se pierde en el metro.
B|cosa|Di algo que grita un camarero.|Di algo que grita un padre viendo el fútbol.
B|cosa|Di un juego para beber.|Di un juego para niños pequeños.
B|cosa|Di algo que la gente hace borracha y se arrepiente.|Di algo que la gente hace en Nochevieja.
B|cosa|Di algo que hay en la barra de un bar de viejos.|Di algo que hay en la sala de espera del médico.
B|cosa|Di algo que te pide un colega y no te devuelve nunca.|Di algo que te pide el banco.
B|cosa|Di algo que lleva todo el mundo en los bolsillos.|Di algo que lleva todo bombero.
B|cosa|Di un deporte que se ve en los bares.|Di un deporte que nadie entiende.
B|cosa|Di un trabajo que no harías ni loco.|Di un trabajo que quieren todos los niños.
B|cosa|Di una app que abres todos los días.|Di una app que tienes y no usas.
B|cosa|Di algo que hay en el maletero de un coche.|Di algo que hay en el bolso de una madre.
B|cosa|Di algo que da pereza limpiar.|Di algo que te da asco tocar.
B|cosa|Di algo que se hereda de un abuelo.|Di algo que se roba en un hotel.
B|cosa|Di algo que se compra en un chino a las tantas.|Di algo que se compra en una farmacia.
B|cosa|Di algo que explota.|Di algo que se infla.
B|cosa|Di un superpoder.|Di algo que hace un gato mejor que tú.
B|cosa|Di algo que siempre se queda sin batería.|Di algo que lleva pilas.
B|animal|Di un animal que da asco.|Di un animal que hay en una granja.
B|animal|Di un animal que podrías ganar en una pelea.|Di un animal que te mataría en diez segundos.
B|animal|Di un animal que parece tonto.|Di un animal muy listo.
B|animal|Di un animal que se come.|Di un animal que tendrías en casa.
B|famoso|Di un futbolista.|Di un actor de Hollywood.
B|famoso|Di un cantante que pone todo el mundo en las fiestas.|Di un cantante que le gusta a tu madre.
B|famoso|Di una canción que se canta a gritos borracho.|Di una canción de Navidad.
B|famoso|Di un presentador o presentadora de la tele.|Di un político.
B|famoso|Di una peli de Disney.|Di una peli de miedo.
B|famoso|Di una serie que ha visto todo el mundo.|Di un programa que ve tu abuela.
B|famoso|Di un superhéroe.|Di un villano de película.
B|famoso|Di un Pokémon.|Di un nombre de perro.
B|num|¿Cuántas cervezas son «una y nos vamos»?|¿Cuántos huevos lleva una tortilla de patatas para cuatro?
B|num|¿A qué hora se acaba una buena noche? Di solo la hora.|¿A qué hora cena tu abuela? Di solo la hora.
B|num|¿Cuántos euros cuesta ya una copa?|¿Cuántos euros cuesta un menú del día?
B|num|Di un número del 1 al 10.|¿Qué nota sacabas en gimnasia?
B|num|¿Cuántas horas hay que dormir para ser persona?|¿Cuántas horas dura un vuelo a Canarias?
B|color|Di un color.|Di un color de pelo.
A|sitio|Di una playa de Cádiz.|Di una playa de Huelva.
A|sitio|Di la ciudad andaluza donde más calor hace.|Di la ciudad andaluza donde más llueve.
A|sitio|Di la feria más grande de Andalucía.|Di un pueblo andaluz con nombre raro.
A|sitio|Di un pueblo blanco.|Di un pueblo con castillo.
A|sitio|Di un sitio de Andalucía donde van todos los guiris.|Di un sitio de Andalucía donde no va nadie.
A|sitio|Di la provincia andaluza con el acento más cerrado.|Di la provincia andaluza donde mejor se come.
A|sitio|Di la provincia andaluza de la que se mete todo el mundo.|Di la provincia andaluza con más olivos.
A|sitio|¿Dónde te irías a pasar la Semana Santa si no te gustan los pasos?|¿Dónde te irías a esquiar?
A|comida|Di algo que se come en la feria a las tantas.|Di algo que se come en Semana Santa.
A|comida|Di algo que lleva el salmorejo.|Di algo que lleva un cocido.
A|comida|Di un pescaíto frito.|Di un pescado de lata.
A|comida|Di lo que se le echa a la tostada del desayuno.|Di lo que se le echa a un bocadillo.
A|comida|Di un dulce de Navidad andaluz.|Di un dulce de cumpleaños.
A|comida|Di una tapa que te ponen gratis en Granada.|Di una comida de hospital.
A|comida|Di algo que cocina tu abuela y nadie lo hace igual.|Di algo que cocina todo el mundo mal.
A|comida|Di algo que se puede comer en agosto a las tres de la tarde.|Di algo que se come cuando hace frío.
A|bebida|Di lo que se bebe en la feria.|Di lo que se bebe en una boda.
A|bebida|Di lo que se bebe en la playa.|Di lo que se bebe en un gimnasio.
A|cosa|Di algo que se lleva a la feria.|Di algo que se lleva a un examen.
A|cosa|Di algo que se lleva a una romería.|Di algo que se lleva a una excursión del cole.
A|cosa|Di algo que hay en el patio de tu abuela.|Di algo que hay en un cementerio.
A|cosa|Di algo que dice un andaluz cuando se sorprende.|Di algo que dice un andaluz cuando se enfada.
A|cosa|Di algo que grita la gente en una procesión.|Di algo que grita la gente en un concierto.
A|cosa|Di algo que se hace a la hora de la siesta.|Di algo que se hace en la cola del súper.
A|cosa|Di algo que hace un guiri en la playa.|Di algo que hace un pescador.
A|cosa|Di algo para aguantar 45 grados.|Di algo para aguantar una clase de tres horas.
A|cosa|Di algo que te pones para ir a la feria.|Di algo que te pones para dormir en invierno.
A|cosa|Di algo que te dice tu abuela cada vez que te ve.|Di algo que te dice un médico.
A|cosa|Di algo que se tira en una boda.|Di algo que se tira por la ventana.
A|cosa|Di un insulto cariñoso.|Di un mote para tu pareja.
A|cosa|Di una excusa para no ir a la procesión.|Di una excusa para no ir al gimnasio.
A|cosa|Di algo que hay en un chiringuito.|Di algo que hay en un barco.
A|famoso|Di un cantante andaluz.|Di un cantante que se murió joven.
A|famoso|Di un humorista andaluz.|Di alguien que no tiene gracia ninguna.
A|famoso|Di un nombre de abuela andaluza.|Di un nombre de niña pija.
A|famoso|Di un nombre de abuelo de pueblo.|Di un nombre de niño moderno.
A|famoso|Di un equipo de fútbol andaluz.|Di un equipo de fútbol de Segunda.
A|famoso|Di una virgen o un cristo famoso.|Di un santo.
A|famoso|Di un andaluz famoso en todo el mundo.|Di un español famoso que ya se murió.
A|animal|Di un animal que se ve en la feria.|Di un animal que se ve en el zoo.
A|animal|Di un bicho que se mete en casa en verano.|Di un bicho que se mete en la comida.
A|num|¿A cuántos grados se empieza a decir «qué fresquito»?|¿A cuántos grados se pone el horno?
A|num|¿Cuántos besos se dan al saludar a una tía abuela?|¿Cuántos nietos tiene una abuela normal?
A|num|¿Cuántas horas dura una siesta como Dios manda?|¿Cuántas horas dura una boda?
A|num|¿Cuántos euros te gastas en un día de feria?|¿Cuántos euros le das a un sobrino por su cumpleaños?
A|num|¿A qué hora se come un domingo en Andalucía? Di solo la hora.|¿A qué hora se levanta un panadero? Di solo la hora.
`;
