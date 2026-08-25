# Calculadora y Normograma de Weaver (Weaver & Christian, 1980)

Aplicación médica interactiva para el **ajuste parental del perímetro cefálico** y el diagnóstico diferencial cuantitativo de **macrocefalia y microcefalia familiar (benigna / constitucional) frente a no familiar (sospecha patológica)**, con **representación gráfica directa en el normograma bidimensional de Weaver** y cálculo de puntuación $Z$ ajustada.

Inspirada y basada en el método publicado en [neuropediatoolkit.org/metodo-de-weaver/](https://neuropediatoolkit.org/metodo-de-weaver/) y en el trabajo original de David D. Weaver y Joe C. Christian (*The Journal of Pediatrics*, 1980).

---

## 🩺 Fundamento Clínico y Metodología

Aproximadamente el **50% de la variabilidad del tamaño craneal es de origen genético/hereditario**. En la práctica neuropediátrica, las curvas de crecimiento estándar (OMS, Nellhaus) a menudo clasifican como anormales a niños con $Z > +2$ (percentil > 97.7%) o $Z < -2$, provocando derivaciones innecesarias, ansiedad familiar y pruebas de neuroimagen prescindibles si el tamaño craneal es simplemente un rasgo heredado de sus progenitores.

### 📐 Fórmulas y Puntuaciones

1. **Puntuaciones Z individuales:**
   $$Z_{\text{niño}} = \frac{\text{PC}_{\text{niño}} - \mu(\text{edad, sexo})}{\sigma(\text{edad, sexo})}$$
   $$Z_{\text{padre}} = \frac{\text{PC}_{\text{padre}} - 55.95}{1.34}, \quad Z_{\text{madre}} = \frac{\text{PC}_{\text{madre}} - 54.94}{1.40}$$

2. **Promedio Parental Z ($Z_{\text{parental}}$ o Mid-Parental Score):**
   $$Z_{\text{parental}} = \frac{Z_{\text{padre}} + Z_{\text{madre}}}{2}$$

3. **Puntuación Z Ajustada de Weaver ($Z_{\text{ajustada}}$):**
   $$Z_{\text{ajustada}} = \frac{Z_{\text{niño}} - r \cdot Z_{\text{parental}}}{\sqrt{1 - r^2}}$$
   *donde $r = 0.48$ (o $0.50$) y la desviación típica residual es $\sigma_{\text{residual}} = \sqrt{1 - 0.48^2} \approx 0.8773$.*

---

## 📊 Características de la Aplicación

- **Representación en el Normograma de Weaver**:
  - Eje X: Promedio parental de desviaciones estándar ($Z_{\text{parental}}$, rango -4 a +4 SD).
  - Eje Y: Desviación estándar del niño/a ($Z_{\text{niño}}$, rango -4 a +4 SD).
  - Banda de normalidad familiar ($\pm 2\text{ SD}$, zona verde sombreada).
  - Línea de regresión genética media ($y = r \cdot x$).
  - Líneas de corte poblacional para macrocefalia ($> +2\text{ SD}$) y microcefalia ($< -2\text{ SD}$).
  - Cuadrantes clínicos identificados visualmente.
  - Punto interactivo del paciente con coordenadas, proyección a los ejes y tooltip dinámico en tiempo real.
- **Evaluación Diagnóstica Automática**:
  - **Macrocefalia Familiar Benigna**: Niño $> +2\text{ SD}$, pero $Z_{\text{ajustada}}$ dentro de $\pm 2\text{ SD}$.
  - **Macrocefalia No Familiar**: Niño $> +2\text{ SD}$ y $Z_{\text{ajustada}} > +2\text{ SD}$ (indicación de valoración etiológica / neuroimagen).
  - **Microcefalia Familiar Benigna**: Niño $< -2\text{ SD}$, pero $Z_{\text{ajustada}}$ dentro de $\pm 2\text{ SD}$.
  - **Microcefalia No Familiar**: Niño $< -2\text{ SD}$ y $Z_{\text{ajustada}} < -2\text{ SD}$.
  - **Normocefalia Concordante** o **Discrepancia Relativa**.
- **Casos Clínicos Predefinidos**: Botones de acceso rápido para probar escenarios clínicos reales con un solo clic.
- **Exportación e Informe Clínico**:
  - Generación de informe clínico en PDF / impresión con todos los datos y la gráfica del normograma incrustada.
  - Descarga del normograma en PNG de alta resolución.
- **Modo Claro / Oscuro**: Adaptable a las preferencias del clínico.
- **Tabla de Referencia Nellhaus Completa**: Desplegable con las medias y desviaciones típicas de 0 a 18 años para ambos sexos.

---

## 🚀 Despliegue con Docker

### Opción 1: Con Docker Compose (Recomendada)

```bash
cd /home/arkantu/workspace/weaver-normogram-app
docker compose up -d --build
```

La aplicación estará disponible inmediatamente en:
👉 **`http://localhost:8120`**

### Opción 2: Con Docker CLI directo

```bash
cd /home/arkantu/workspace/weaver-normogram-app

# Construir la imagen
docker build -t weaver-normogram:latest .

# Ejecutar el contenedor
docker run -d --name weaver-normogram-app -p 8120:80 weaver-normogram:latest
```

---

## 🧪 Pruebas y Validación

Para verificar los cálculos con el caso de ejemplo típico:
- Niño varón de 18 meses, PC = 51.5 cm $\rightarrow$ $Z_{\text{niño}} = +2.35\text{ SD}$ (Macrocefalia poblacional).
- Padre PC = 59.0 cm $\rightarrow$ $Z_{\text{padre}} = +2.28\text{ SD}$.
- Madre PC = 57.5 cm $\rightarrow$ $Z_{\text{madre}} = +1.83\text{ SD}$.
- Promedio parental $\rightarrow$ $Z_{\text{parental}} = +2.05\text{ SD}$.
- Puntuación Z Ajustada $\rightarrow$ $Z_{\text{ajustada}} = \frac{2.35 - 0.48(2.05)}{0.8773} = \mathbf{+1.56\text{ SD}}$ (Dentro de $\pm 2\text{ SD}$).
- **Diagnóstico**: *Macrocefalia Familiar Benigna*.

---

## 📚 Bibliografía

1. **Weaver DD, Christian JC.** *Familial variation of head size and adjustment for parental head circumference.* J Pediatr. 1980 Jun;96(6):990-4.
2. **Nellhaus G.** *Head circumference from birth to eighteen years. Practical composite international and interracial graphs.* Pediatrics. 1968 Jan;41(1):106-14.
3. **Neuropediatoolkit.org.** *Método de Weaver: Ajuste parental del perímetro cefálico.* [https://neuropediatoolkit.org/metodo-de-weaver/](https://neuropediatoolkit.org/metodo-de-weaver/)
