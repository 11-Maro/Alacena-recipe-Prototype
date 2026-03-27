Diseña un prototipo de aplicación móvil enfocado en la recomendación inteligente de recetas para adultos jóvenes con poco tiempo.

## Objetivo del prototipo

Permitir demostrar cómo las recomendaciones de recetas cambian dinámicamente según:

* Metas nutricionales del usuario
* Preferencias alimentarias
* Tiempo disponible para cocinar

El prototipo debe ser claro, interactivo y fácil de entender en una demostración de 1 minuto.

---

## Flujo principal (pantallas obligatorias)

### 1. Pantalla de Recomendaciones (pantalla principal)

Mostrar:

* Lista de recetas recomendadas (cards)
* Cada receta debe incluir:

  * Nombre
  * Tiempo de preparación (ej: 15 min, 30 min)
  * Indicador nutricional (ej: alto en proteína, balanceado, bajo en carbohidratos)
* Etiqueta visual tipo:

  * "Recomendado para tus objetivos"
  * "Rápido"
  * "Vegetariano"

Filtros visibles:

* Filtro por tiempo (ej: <15 min, <30 min, >30 min)

Comportamiento clave:

* Las recetas deben cambiar cuando se modifican:

  * preferencias
  * metas nutricionales

---

### 2. Pantalla de Perfil / Preferencias

Sección editable donde el usuario puede cambiar:

#### Preferencias alimentarias:

* Tipo de dieta:

  * Omnívoro
  * Vegetariano
  * Vegano
* Preferencias de proteína:

  * Pollo
  * Res
  * Cerdo
  * Ninguna
* Restricciones:

  * No pescado
  * No ciertos vegetales

#### Metas nutricionales:

* Alto en proteína
* Bajo en calorías
* Balanceado
* Ganancia muscular

Debe incluir:

* Botón "Guardar cambios"
* Feedback visual de que los cambios afectan recomendaciones

---

### 3. Pantalla de Detalle de Receta

Mostrar:

* Ingredientes (asumir que ya se basan en inventario del usuario)
* Tiempo total
* Información nutricional básica
* Botón “Cocinar”

---

## Comportamiento clave para demo (MUY IMPORTANTE)

Simular cambios dinámicos:

* Si el usuario cambia a "Vegetariano":
  → desaparecen recetas con carne

* Si selecciona "Alto en proteína":
  → aparecen recetas con pollo, legumbres, etc.

* Si filtra por "<15 min":
  → solo recetas rápidas

Este cambio debe ser evidente visualmente en la lista de recomendaciones.

---

## Estilo visual

* Minimalista, moderno
* Enfocado en claridad
* Uso de cards para recetas
* Iconos simples para:

  * tiempo
  * nutrición
  * tipo de dieta

---

## Objetivo de validación

El prototipo debe permitir evaluar:

* Si los usuarios entienden las recomendaciones
* Si perciben valor en la personalización
* Si el sistema reduce el esfuerzo de decidir qué cocinar

---

## Nota importante

No es necesario backend real. Simular datos es suficiente, pero el comportamiento debe parecer dinámico e inteligente.
