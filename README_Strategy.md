# Sistema de Autenticación - Patrón Strategy

Este proyecto demuestra la implementación del **Patrón de Diseño Strategy** utilizando un sistema de autenticación con diferentes métodos de login.

## 🎯 Objetivo

Mostrar cómo el patrón Strategy permite cambiar algoritmos de autenticación en tiempo de ejecución, manteniendo el código flexible y extensible.

## 🏗️ Estructura del Patrón Strategy

### 1. **Strategy Interface** - `AutenticacionStrategy.java`

Define la interfaz común para todas las estrategias de autenticación.

### 2. **Concrete Strategies** - Implementaciones específicas:

- **`AutenticacionPasswordStrategy.java`**: Autenticación tradicional con usuario y contraseña
- **`AutenticacionHuellaStrategy.java`**: Autenticación biométrica por huella digital
- **`AutenticacionOTPStrategy.java`**: Autenticación con código de un solo uso (OTP)

### 3. **Context** - `GestorDeAutenticacion.java`

Clase que utiliza las estrategias y permite cambiarlas dinámicamente.

### 4. **Client** - `DemostracionStrategy.java`

Aplicación principal que demuestra el uso del patrón.

## 🚀 Cómo ejecutar el proyecto

1. **Compilar el proyecto:**

   ```bash
   javac -d . src/java/strategy/*.java
   ```

2. **Ejecutar la aplicación:**
   ```bash
   java strategy.DemostracionStrategy
   ```

## 🔐 Credenciales de prueba

### Usuario y Contraseña:

- Usuario: `admin` | Contraseña: `123456`
- Usuario: `user` | Contraseña: `password`

### Huella Digital:

- Usuario: `admin` | Huella: `HUELLA12345`
- Usuario: `user` | Huella: `HUELLA67890`

### Código OTP:

- Usuario: `admin` | OTP: `123456`
- Usuario: `user` | OTP: `654321`

## 🎪 Características del patrón implementado

### ✅ **Ventajas demostradas:**

1. **Flexibilidad**: Puedes cambiar el método de autenticación sin modificar el código cliente
2. **Extensibilidad**: Es fácil agregar nuevos métodos de autenticación
3. **Separación de responsabilidades**: Cada estrategia maneja su propia lógica
4. **Reutilización**: Las estrategias pueden ser reutilizadas en diferentes contextos

### 🔄 **Cambio dinámico de estrategias:**

El sistema permite cambiar entre diferentes métodos de autenticación en tiempo de ejecución, demostrando la principal ventaja del patrón Strategy.

## 📚 Conceptos del Patrón Strategy aplicados

1. **Strategy**: Interfaz común (`AutenticacionStrategy`)
2. **ConcreteStrategy**: Implementaciones específicas (Password, Huella, OTP)
3. **Context**: Clase que usa las estrategias (`GestorDeAutenticacion`)
4. **Cliente**: Código que configura y usa el contexto (`DemostracionStrategy`)

## 🎯 Caso de uso real

Este sistema simula un escenario real donde una aplicación necesita soportar múltiples métodos de autenticación:

- **Usuarios tradicionales**: Usuario y contraseña
- **Usuarios premium**: Autenticación biométrica
- **Usuarios con alta seguridad**: Códigos OTP

La flexibilidad del patrón Strategy permite que la aplicación soporte todos estos métodos sin código complejo o condicionales extensas.
