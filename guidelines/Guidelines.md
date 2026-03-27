**Add your own guidelines here**

<!--

System Guidelines

Use this file to provide the AI with rules and guidelines you want it to follow.
This template outlines a few examples of things you can add. You can add your own sections and format it to suit your needs

TIP: More context isn't always better. It can confuse the LLM. Try and add the most important rules you need

# General guidelines

Any general rules you want the AI to follow.
For example:

* Only use absolute positioning when necessary. Opt for responsive and well structured layouts that use flexbox and grid by default
* Refactor code as you go to keep code clean
* Keep file sizes small and put helper functions and components in their own files.

--------------

# Design system guidelines
Rules for how the AI should make generations look like your company's design system

Additionally, if you select a design system to use in the prompt box, you can reference
your design system's components, tokens, variables and components.
For example:

* Use a base font-size of 14px
* Date formats should always be in the format “Jun 10”
* The bottom toolbar should only ever have a maximum of 4 items
* Never use the floating action button with the bottom toolbar
* Chips should always come in sets of 3 or more
* Don't use a dropdown if there are 2 or fewer options

You can also create sub sections and add more specific details
For example:


## Button
The Button component is a fundamental interactive element in our design system, designed to trigger actions or navigate
users through the application. It provides visual feedback and clear affordances to enhance user experience.

### Usage
Buttons should be used for important actions that users need to take, such as form submissions, confirming choices,
or initiating processes. They communicate interactivity and should have clear, action-oriented labels.

### Variants
* Primary Button
  * Purpose : Used for the main action in a section or page
  * Visual Style : Bold, filled with the primary brand color
  * Usage : One primary button per section to guide users toward the most important action
* Secondary Button
  * Purpose : Used for alternative or supporting actions
  * Visual Style : Outlined with the primary color, transparent background
  * Usage : Can appear alongside a primary button for less important actions
* Tertiary Button
  * Purpose : Used for the least important actions
  * Visual Style : Text-only with no border, using primary color
  * Usage : For actions that should be available but not emphasized
-->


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



generalo en español y navegable, deben ser maximo 4 pantallas: 1 de perfil del usuario donde configura o cambia sus preferencias, 2 de las recetas recomendadas según lo que se cambie o esté en el perfil y 1 de la vista de una receta, añade al perfil una sección de macronutrientes que muestre que tan cerca está a la meta diaria de cada uno (proteína, carbohidratos, grasas y fribra)
