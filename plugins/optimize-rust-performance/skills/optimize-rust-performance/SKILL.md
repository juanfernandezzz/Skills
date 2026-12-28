---
name: optimize-rust-performance
description: "Auditar y optimizar aplicaciones Rust para reducir latencia, CPU, memoria, asignaciones y tamaño de código conservando todas las funciones. Usar en revisiones de rendimiento, profiling, benchmarks y optimización de aplicaciones nativas Windows, renderizadores, bucles de eventos, entrada, audio y concurrencia."
---

# Optimizar rendimiento Rust sin cambiar funcionalidad

## Contrato de trabajo
- Fijar versión, commit, toolchain, plataforma, perfil Cargo y características antes de comparar.
- Inventariar todos los archivos y funciones observables. Separar lectura completa, inspección parcial y archivos no accesibles.
- Optimizar solo rendimiento. Mantener resultados, formato, orden de eventos, errores, interacción, compatibilidad de CPU, opciones y características.
- No eliminar funcionalidades, comprobaciones que sostienen el comportamiento, ni tiempos deliberados de interacción para mejorar un número.
- No confundir menos líneas con menos instrucciones, menos asignaciones, menor memoria o menor latencia.
- Definir hipótesis, métrica primaria, guardas de regresión, confirmación, refutación y coste de equivocarse.
- Priorizar eliminar trabajo repetido y mejoras algorítmicas; luego representación, asignaciones, copias, llamadas al sistema, compilación y microajustes.
- Conservar cambios reversibles y revisar el diff antes de publicar.

## Medición reproducible
- Comprobar primero que el benchmark ejecuta el trabajo prometido: salida correcta, número de operaciones, errores, cancelaciones y límite temporal. Borrar resultados previos para no aceptar un archivo antiguo como resultado nuevo.
- Estimar el límite físico y algorítmico: bytes que necesariamente se leen/escriben, ancho de banda, coste de llamadas externas y fracción de tiempo optimizable. Aplicar Amdahl: una mejora de un componente no se traslada íntegra al programa.
- Identificar qué limita cada escenario: CPU, memoria, sincronización, I/O, renderizado, throttling o el propio generador de carga. No comparar implementaciones con distinta cantidad de trabajo, calidad o configuración de tuning.
- Comparar release contra release, mismo compilador, Cargo.lock, target y funciones. Separar compilación de ejecución.
- Crear reproducciones representativas: arranque hasta primer cuadro, reposo, hover, pulsación, repetición, redimensionado, menús, modificadores, dictado y cierre.
- Medir tiempo de pared y CPU agregada de todos los hilos y procesos auxiliares. Distinguir working set, private bytes, memoria retenida, pico, bytes asignados y número de asignaciones.
- Medir recursos nativos además del heap Rust: DIB, DC, handles GDI, hilos, procesos, buffers y contextos de modelos.
- Tomar baseline antes de modificar. Conservar binarios y entradas del baseline.
- Calentar únicamente las pruebas de estado estable; medir por separado arranque frío, primer uso y caché caliente.
- Repetir pruebas en orden alternado. Reportar mediana, percentiles, dispersión, muestras y condiciones; no prometer un porcentaje a partir de una ejecución.
- Usar como mínimo cinco ejecuciones independientes por variante para una comparación inicial. Separar mediana de cuadros de una ejecución, mediana entre ejecuciones y percentiles de latencia; no inventar percentiles a partir de mínimos/máximos.
- Si la variación es comparable al efecto, marcar el resultado como inconcluso. No seleccionar solo la ejecución más rápida ni interpretar rangos solapados como prueba estadística formal.
- Evitar compilaciones, perfiles o tareas competidoras durante benchmarks. Documentar lo que no se pudo controlar.
- Usar black_box en entradas y salidas de microbenchmarks; comprobar que el optimizador no eliminó el trabajo.
- Localizar el coste con muestreo CPU y perfil de asignaciones; si no están disponibles, usar contadores y benchmarks focalizados y declarar su cobertura.
- Elegir herramientas compatibles con el sistema: Windows WPR/WPA, VTune o Superluminal; Linux perf, heaptrack, DHAT/Callgrind; macOS Instruments; Criterion o Divan para microbenchmarks.
- Activar símbolos para perfiles. Los frame pointers son una opción de diagnóstico que debe mantenerse igual en ambos lados de la comparación.
- Ejecutar Clippy con grupo perf y las pruebas relevantes. No introducir una campaña de estilo ajena al objetivo.

## Algoritmos y representación
- Sustituir búsquedas repetidas y recorridos anidados evitables; usar tablas directas para dominios pequeños y acotados.
- No cambiar el orden observable: swap_remove solo cuando el orden no importa; retain para eliminación masiva; VecDeque para colas.
- Fusionar iteradores y evitar collect intermedios; devolver iteradores cuando el consumidor no necesita propiedad.
- Usar size_hint o capacidad estimada para colecciones; evitar sobrerreservas enormes basadas en límites poco realistas.
- Acumular mínimos, máximos, flags o contadores directamente en lugar de construir una colección temporal.
- Favorecer disposición contigua y localidad de caché; separar campos calientes de datos voluminosos fríos cuando la medición lo apoye.
- Evitar cadenas de Box/Arc innecesarias; no eliminar indireccionamientos necesarios para compartir datos grandes.
- Considerar Box<[T]> y Box<str> para secuencias internas inmutables muy repetidas. Medir el ahorro total, incluido el coste de conversión.
- Reducir capacidad sobrante al finalizar colecciones grandes de larga duración; no hacer shrink_to_fit dentro de ciclos que volverán a crecer.

## Propiedad, asignaciones y cadenas
- Preferir préstamos &T, &str, &[T] y &Path cuando no se necesita conservar el valor. Usar Cow si normalmente puede devolverse prestado.
- Pasar valores Copy pequeños sin imponer una regla universal por tamaño; el ABI y el código generado mandan.
- Eliminar clones de estructuras profundas en rutas calientes; inspeccionar qué copia realmente Clone.
- Usar clear, clone_from, extend y buffers reutilizables. Mantener un límite de capacidad retenida si hay entradas extraordinariamente grandes.
- Preferir asignaciones a valores existentes mediante clone_from/ToOwned::clone_into cuando permitan reutilizar capacidad; con String considerar también clear + push_str. No asumir que todos los Clone reutilizan almacenamiento.
- Usar write! sobre un buffer reutilizado cuando se necesita construir texto; format_args! y campos estructurados para logging.
- Evitar calcular mensajes, errores o valores por defecto que no se usan; preferir variantes lazy cuando el cálculo es costoso.
- Usar HashMap::entry para una sola búsqueda y reservar capacidad cuando se conoce el volumen.
- Cambiar hasher solo si aparece en el perfil y sus claves cumplen los supuestos del candidato. Eliminar el hash por completo cuando una tabla indexada expresa el dominio.
- Comparar asignadores con el workload real. La recomendación de mimalloc es un candidato, no una garantía; incluir arranque, memoria retenida y tamaño de binario.
- Considerar arenas para objetos efímeros con vida común, verificando cuándo se libera realmente la memoria.

## Renderizado y recursos nativos
- Medir separadamente geometría, rasterización, composición, conversión de píxeles y presentación.
- No crear recursos de presentación para superficies que solo sirven como caché o PNG. Asignarlos al necesitarlos y liberar todos los handles correspondientes.
- Evitar copiar máscaras de recorte completas en cada save/restore: compartir estados inmutables y copiar solo al mutar; comprobar recortes anidados y restauración.
- Reutilizar buffers y paths si la API lo permite sin retener datos incorrectos.
- Cachear únicamente cálculos caros repetidos y acotar memoria. Incluir fuente, tamaño, escala, estilo, layout, tema, estado y demás dependencias reales en la clave.
- Distinguir dependencias de la rasterización y de la composición: si color y negrita simulada se aplican después, no duplicar el bitmap por ellas. Si cambia realmente la fuente o el rasterizador, invalidar la caché.
- Limitar tanto bytes de payload como número de entradas: los glifos vacíos también consumen metadatos. Incluir capacidad del HashMap, vectores, asignador y recursos nativos al estimar memoria total; un límite de 64 KiB de píxeles no significa 64 KiB de heap total.
- Para tamaños flotantes conservar la identidad exacta cuando esa sea la semántica original; no cuantizar DPI o tamaños para aumentar hits sin comprobar los píxeles. Probar hit, miss, expulsión, redimensionados sucesivos y elementos mayores que la caché.
- Distinguir memoria eliminada por construcción de memoria observada: un bitmap BGRA evita aproximadamente 4 × ancho × alto bytes de píxeles y sus objetos nativos; el working set puede variar por paginación, cachés y asignador.
- No cachear solo por posición cuando los píxeles dependen de modificadores, DPI, hover, pulsación o contenido.
- Mantener equivalencia de píxeles con comparación contra baseline en todos los temas, layouts y estados relevantes, además de tamaños extremos y escalas.
- Separar snapshots baratos para hit testing de datos costosos de pintar, como niveles de audio o métricas de texto.
- Evitar recorrer el framebuffer completo por cambios locales si el coste de dirty regions es menor; comprobar solapamiento, menú, transparencia y composición.
- Mantener la sincronización de GDI y el orden de escrituras al reutilizar memoria compartida con APIs nativas.

## Eventos, entrada y concurrencia
- Dormir o esperar eventos en reposo; no sustituir esperas por busy polling.
- Calcular el próximo deadline sin asignaciones temporales y desarmar timers cuando no hay trabajo.
- No retrasar continuamente un deadline al recibir eventos ajenos. Distinguir temporizador armado de fecha de vencimiento.
- Coalescer repintados que producen el mismo resultado, manteniendo la respuesta inmediata de pulsaciones cuando forma parte del contrato.
- No agrupar eventos de teclado a costa del orden, la liberación de modificadores, autorepeat, teclas físicas, AltGr, Caps Lock, Fn, foco o comportamiento del helper.
- Diferir trabajo pesado fuera del camino del primer cuadro; medir también primer uso y la memoria de fondo.
- Mantener locks cortos; extraer el trabajo pesado y el I/O de la sección crítica cuando el orden lo permita.
- Comparar coste de compartir con coste de recalcular. No introducir Arc/Mutex, tareas o hilos para trabajo diminuto sin medir.
- Para async, usar backpressure y concurrencia acotada; no bloquear el executor ni conservar locks durante await.
- En bucles CPU intensivos cooperativos, ajustar yielding por trabajo y latencia, no por cada elemento automáticamente.
- Medir tamaño de futuros, parámetros y valores vivos a través de await; sacar preparación fuera del bloque async cuando reduce copias y memoria.
- Revisar buffers de audio, conversiones, downsampling, duración de grabación, carga y retención de modelos. No degradar calidad de transcripción sin autorización.
- No recalcular ventanas RMS/logaritmos en consultas de geometría o hit testing. Obtener los niveles una vez por cuadro; si se cachean ventanas terminadas, conservar los límites de muestras, orden, ganancia y tratamiento de la ventana parcial.
- Soltar explícitamente audio original después del remuestreo y antes de una inferencia larga cuando ya no se use; si la tasa ya coincide, estudiar transferir el Vec en vez de copiarlo. Mantener normalización, filtros, detección de silencio y reintentos del modelo.
- No reducir artificialmente el número de hilos, ventana del modelo o precisión por una regla genérica. Medir latencia, CPU total, memoria y exactitud; respetar resultados de pruebas previas y casos de repetición del decodificador.

## Compilación y código generado
- Situar perfiles en el Cargo.toml raíz. Comparar opt-level, thin/fat LTO, codegen-units, símbolos y strip con métricas separadas.
- No confundir menor binario o compilación más rápida con ejecución más rápida.
- Mantener características habilitadas. No deshabilitar dictado u otra función para publicar un benchmark favorable.
- Mantener separados problemas de entorno y defectos del cambio. Registrar compilador C/C++, CMake, generador y bindings de dependencias nativas; usar bindings distribuidos por la dependencia si están soportados. No editar funcionalidades para hacer desaparecer un fallo de herramientas.
- Verificar que bindings precompilados correspondan al ABI/target real: los incluidos por una dependencia pueden ser de Linux y fallar las comprobaciones de tamaño en Windows. No borrar esos asserts para fingir compatibilidad; generar bindings con libclang para el target. Si CMake/MSVC falla al generar objetos, comprobar longitud de rutas y codificación y probar un target-dir corto, sin modificar el código del producto.
- Usar target-cpu compatible con todos los equipos soportados; native sirve para un equipo controlado, no para ampliar silenciosamente requisitos de distribución.
- Considerar PGO con entrenamiento representativo y validar con cargas distintas; contabilizar mantenimiento y reproducibilidad.
- Comparar tipos concretos, generics y dispatch dinámico por inlining, tamaño y localidad. No convertir arquitectura entera por una llamada fría.
- Evitar multiplicación innecesaria de monomorfizaciones; extraer lógica pesada no genérica cuando reduzca código sin perjudicar la ruta caliente. M-DI-HIERARCHY está motivada especialmente por servicios async; no es una prohibición universal de dyn.
- Mantener APIs que permitan reutilizar propiedad: si el destinatario almacena texto o un buffer, aceptar el valor poseído puede evitar copiarlo. AsRef en fronteras no obliga a convertir siempre a owned. Read/Write permiten buffers y pruebas sin I/O real.
- Mantener wrappers de tipos de coste cero; no eliminar invariantes por un ahorro no medido.
- Usar iteración, slicing y comprobaciones explícitas para facilitar eliminación de bounds checks. No añadir unsafe sin ventaja medida y una demostración de invariantes.
- Tratar inline, unrolling, SIMD y otras pistas como experimentos; verificar assembly, CPU compatibles y regresiones de tamaño.
- Evitar cambios de versión de dependencias sin necesidad de rendimiento y sin pruebas equivalentes.

## Validación de equivalencia
- Usar la versión original como oráculo independiente para refactors de rendimiento.
- Para transformaciones puras, generar un dominio amplio y comprobar igualdad exacta, inversas, idempotencia o invariantes apropiados.
- Evitar tautologías que repiten la implementación y generadores que descartan casi todos los casos.
- Diseñar entradas válidas directamente y guardar semilla y contraejemplo mínimo cuando falla una prueba.
- Cubrir límites, vacíos, Unicode, tamaños extremos, variantes y secuencias de estados cuando correspondan.
- No introducir una dependencia de property testing si una enumeración exhaustiva pequeña o un generador determinista suficiente resuelven el contrato.
- Probar escritura y modificadores con backend simulado antes de interacción real. Aislar configuración de usuario.
- Comparar renderizados cacheados con reconstrucción y con baseline; igualdad en una imagen no prueba todos los estados.
- Ejecutar pruebas con y sin features cuando ambas variantes existen; distinguir lo compilado, ejecutado y observado.
- Mantener pruebas que fallen ante una regresión real; no tests de detalles internos sin consecuencia observable.
- Informar mejoras medidas, cambios equivalentes por estructura y oportunidades pendientes por separado. Declarar límites de cobertura y supuestos que invalidan los resultados.
- Verificar timers y máquinas de estados con reloj controlado: ausencia de deadlines, deadlines pasados, simultáneos, repetición, mantener pulsado, animación y tareas de fondo. Conservar saturación y mínimos deliberados.
- No confundir PNG idénticos con igualdad de foco, accesibilidad, inyección, elevación, audio, timers o presentación BitBlt. Probar cada contrato por el mecanismo que lo observa.
- Para funcionalidades opcionales, una compilación exitosa no prueba la calidad de salida. Documentar por separado tests con datos sintéticos, modelos reales, micrófono, dispositivos y casos ignorados.

## Decisiones y cierre
- Mantener un registro por candidato: localización, frecuencia, coste evitado, cambio mínimo, evidencia, riesgo de regresión y estado (aceptado, descartado o pendiente).
- Dejar intactos helpers de diagnóstico, instaladores y self-tests fríos cuando su coste no afecte al objetivo real. No contabilizar mejoras de compilación como ahorro de CPU durante uso del teclado.
- Evaluar arenas, small-vector o buffers en stack solo con tamaños y vidas conocidos: aumentar stack, padding o capacidad retenida puede empeorar el resultado.
- Conservar la caché de modelo si evita recargas; no imponer eliminación de statics a cachés puramente de rendimiento. Evitar que una caché global añada bloqueos, contamine resultados o haga observable un estado que antes no existía.
- Usar logs por nivel y campos estructurados; comprobar el coste con logging desactivado y activado, no solo el formato. No reemplazar stdout cuando forme parte del contrato de una CLI.
- Introducir clock/I/O inyectables y pruebas de propiedades en la medida necesaria para validar el cambio, sin rehacer toda la arquitectura por estilo.
- No presentar nomenclatura, documentación, estructura de carpetas, TODOs, estilo de panics o auditoría de seguridad como optimizaciones. Mantener invariantes y semántica porque son parte de la preservación funcional.
- Conservar hashes de binarios, resultados y comandos reproducibles. Vincular cada afirmación al escenario probado y registrar plataforma, toolchain, flags, fecha y limitaciones del equipo.
- Revisar archivos exactos antes de commit; excluir builds, capturas, credenciales y artefactos ajenos al cambio. Verificar cabeza remota y publicar sin reescribir etiquetas o historial; usar la autorización existente del usuario.
- Entregar cambios, mediciones y límites con confianza proporcional a la evidencia.

## Aplicación y límites observados en osk-win

- Cuando cambia el alcance por decisión del usuario, conserva tres referencias si están disponibles: versión original, primera optimización y candidato con las mismas funciones. Mide aparte la edición con funciones retiradas. Registra también qué dependencias y versiones permanecen idénticas.
- En cinco procesos nuevos por variante, reutilizar la memoria de PathBuilder en fill, stroke y clip redujo las solicitudes Rust de asignación o reasignación en el hilo de dibujo. A 800 × 300 pasaron de 391 a 129 por repintado caliente y de 2.095 a 775 por reconstrucción. Ambas variantes conservaban el dictado. La prueba compara píxeles y exige que un path consumido no reaparezca después de una operación vacía. Los contadores excluyen GDI y otros hilos.
- Para muestras de memoria, verifica el PNG decodificado, dimensiones y hashes de imagen y ejecutable. Registra intentos, errores de API y si el proceso seguía vivo. Una muestra fallida nunca representa cero bytes. En Windows, el proceso puede liberar sus objetos GDI antes de señalar su salida. Para distinguir esa fase, registra antes de la llamada si ya se emitió una marca de fin del trabajo y comprueba que hubo muestras válidas durante el dibujo. Conserva el dato fallido. Si necesitas repetir una comparación emparejada, guarda ambas observaciones y repite ambas variantes en el mismo orden.
- Comprueba el primer cuadro en un proceso nuevo. Una segunda resolución en el mismo proceso puede compartir la fuente ya inicializada. Para reconstrucciones invalida la caché antes de cada cuadro y verifica el resultado. Mide la presentación y el despacho de entrada por separado.
- En un perfil de CPU conserva el PDB correspondiente al ejecutable y distingue muestras inclusivas y exclusivas. Mantén la instrumentación de asignaciones fuera del producto. Cuenta por separado solicitudes, bytes solicitados y capacidad retenida.
- Al transferir un Vec de audio, considera la capacidad del grabador además de la longitud. La transferencia a 16 kHz se ensayó con datos sintéticos y quedó fuera del producto. Una inferencia correcta con un archivo conocido comprueba el recorrido del modelo para ese archivo, y la captura física requiere una prueba distinta.
- Para cambios visuales autorizados, comprueba la zona de clic frente a las teclas y al tirador de tamaño. Un botón que abre una operación en segundo plano necesita una prueba del clic sin inyección de tecla y otra de los resultados de la operación.

Al cachear una franja de una interfaz, distingue el tamaño de la superficie donde se rasterizan las figuras del número de filas que conviene conservar. En este teclado, dibujar la barra directamente en una superficie de poca altura cambió un canal en un píxel de un cuadro de 14 × 10. Dibujarla en el destino completo y copiar después sus filas conservó los 303 PNG del ensayo. Al definir la clave de la caché, incluye los estados que cambian su aspecto y captura las filas antes de las capas interactivas que se pintan encima. Comprueba tanto aciertos como transiciones, con un oráculo de la versión anterior.

Para medir una ventana de Windows en pantalla, espera a que el punto observado pertenezca al HWND del proceso probado y comprueba el píxel de cada transición antes de contarla. Indica si el tiempo de pared incluye la espera de presentación y separa ese dato de la CPU del proceso. En este ensayo de 300 cambios de hover la mediana de CPU bajó de 922 a 703 ms en cinco pares de procesos. El pico muestreado de memoria privada aumentó entre 180 y 496 KiB según el tamaño. Conserva esos costes junto con el ahorro de asignaciones por cuadro. [Método, dispersión y datos de osk-win](https://github.com/juanfernandezzz/osk-win/blob/c694da2bd0fa4763aa35d652a74f8852acae2e03/docs/performance-after-0.3.1.md).

## Cobertura de criterios de las fuentes
Usar este mapa para comprobar que una revisión exhaustiva no se queda solo en la sección titulada performance:
- Microsoft rendimiento: M-ASYNC-STACK-SIZE, M-AVOID-INDIRECTION, M-BOX-DST, M-FAST-HASHER, M-HOTPATH, M-INITIAL-CAPACITY, M-LOG-OVERHEAD, M-MEM-REUSE, M-SHRINK-TO-FIT, M-THROUGHPUT, M-YIELD-POINTS.
- Microsoft aplicaciones: M-MIMALLOC-APPS y M-TARGET-CPU como experimentos con restricciones de distribución, no cambios automáticos.
- Microsoft criterios indirectos: M-AVOID-STATICS (excepción de cachés de rendimiento), M-LOG-STRUCTURED/M-LOG-NOT-PRINT, M-IMPL-ASREF/M-IMPL-IO/M-COLLECTION-TRAITS, M-DI-HIERARCHY/M-AVOID-WRAPPERS/M-SIMPLE-ABSTRACTIONS/M-SERVICES-CLONE, M-TAUTOLOGICAL-TESTS/M-MOCKABLE-SYSCALLS/M-STATIC-VERIFICATION, M-FEATURES-ADDITIVE, M-UNSAFE y tipos con invariantes. Separar M-SMALLER-CRATES y macros cuando su beneficio sea tiempo de compilación, no ejecución.
- Joshua: quince reglas, niveles de prioridad y referencias de profiling, colecciones, ownership, traits, async y tests. Mantener una variable experimental a la vez cuando se necesite atribuir la ganancia.
- Pixel: préstamos, Cow, Copy pequeños, eliminación de collect intermedios, clones justificados, tipos de coste cero y snapshots revisados. El umbral de 24 bytes es una heurística de esa fuente, no una propiedad universal del ABI. Sus exclusiones de FFI, async y asignadores son específicas de su repositorio.
- Benchmark checklist: límite físico, Amdahl, carga válida, tuning comparable, trabajo realmente completado, identificación del limitante y repetibilidad. Separar instrumentos de profiling de las corridas finales.
- Property-based testing: equivalencia con referencia independiente, generadores válidos, límites, invariantes, no vacuidad, reducción de fallos y reproducibilidad. Preferir enumeración determinista cuando sea suficiente y documentar que no equivale a explorar todos los inputs.

En una UI que consulta la red, valida el cruce entre la petición automática y una petición manual. Un clic que coincide con una consulta silenciosa debe recibir su resultado. Prueba también el clic inmediatamente posterior a la finalización para detectar pérdidas de avisos o solicitudes duplicadas.

Para comprobar la entrega de una tecla en Windows, usa una ventana receptora de prueba y confirma que tiene el foco. Comprueba también que la ventana en el punto de clic pertenece al binario bajo prueba. En osk-win se localizó la etiqueta de versión comparando el render normal y el render con el puntero encima, al tamaño real del cliente. El texto accesible del diálogo confirmó la respuesta de la consulta y el receptor registró el carácter de la tecla A. Una entrega correcta acredita el recorrido de entrada; para informar de su latencia hacen falta marcas de tiempo y repeticiones.

## Fuentes y conflictos
Consultar las versiones actuales y los enlaces internos pertinentes:
- Microsoft Pragmatic Rust Guidelines: https://microsoft.github.io/rust-guidelines/guidelines/checklist/index.html
- Medición, perfiles y asignaciones según The Rust Performance Book: https://nnethercote.github.io/perf-book/benchmarking.html, https://nnethercote.github.io/perf-book/profiling.html y https://nnethercote.github.io/perf-book/heap-allocations.html
- Rulebook de rendimiento: https://github.com/joshuadavidthomas/agent-skills/blob/main/rust/performance.md
- Integración de Microsoft y aportes de propiedad de Pixel: https://github.com/Pixel-CLI/pixel/tree/main/.agents/skills/rust-guidelines
- Propiedades y oráculos: https://github.com/trailofbits/skills/tree/main/plugins/property-based-testing/skills/property-based-testing
- Disciplina de benchmarks: https://github.com/cursor/plugins/blob/main/pstack/skills/benchmark-checklist/SKILL.md
- Herramientas de profiling: https://github.com/joshuadavidthomas/agent-skills/blob/main/rust/references/profiling-and-benchmarking.md
- Asignaciones y colecciones: https://github.com/joshuadavidthomas/agent-skills/blob/main/rust/references/allocation-and-data-structures.md

Síntesis redactada a partir de criterios leídos durante la revisión de osk-win 0.3.0, noviembre de 2026. Microsoft/Pixel comparten gran parte del corpus; conservar atribución a Microsoft y Apollo GraphQL para sus aportes respectivos. Volver a comprobar versiones y enlaces en una aplicación futura. Las reglas anteriores son criterios de decisión; no implican que todas esas técnicas se hayan aplicado o medido en osk-win.

Priorizar evidencia local sobre porcentajes ajenos. Deduplicar criterios compartidos entre Microsoft y Pixel. No trasladar exclusiones específicas del proyecto Pixel a otra aplicación. Registrar límites ambientales sin presentar una instalación, medición o publicación fallida como exitosa.

