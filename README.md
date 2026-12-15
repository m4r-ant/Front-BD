# Aeropuerto · Interfaz de demostración

Aplicación Next.js para consultar vuelos, crear y consultar reservas, ver equipaje y registrar un check-in con la [API del sistema de aeropuerto](https://github.com/m4r-ant/Sistema-de-Gesti-n-de-Aeropuerto).

## Ejecutar ambos proyectos

1. En el repositorio del backend, inicia `sh mvnw spring-boot:run -Dspring-boot.run.profiles=demo` (Java 21). La API local escucha en el puerto 8080.
2. Aquí, con Node.js 22, ejecuta `pnpm install --frozen-lockfile --ignore-scripts` y `pnpm dev`.
3. Abre http://localhost:3000. Si el backend usa otra dirección, define `AIRPORT_BACKEND_URL` con su URL base y reinicia Next.js.

## Recorrido con datos ficticios

- **Vuelos:** consulta `DEMO101`, su aeronave y la puerta A1.
- **Mis reservas / Equipaje:** busca el pasajero con ID `1`. Verás la reserva `DEMORSV1` y una maleta de 12,50 kg.
- **Check-in:** usa la reserva `1`, un asiento numérico de ejemplo y la puerta `1`. Selecciona fecha y hora y guarda.

Ejecuta `pnpm build` para verificar la compilación. La demo está pensada para uso local con el backend de pruebas.
