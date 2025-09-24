package strategy;

import java.util.Scanner;

/**
 * Clase principal que demuestra el uso del patrón Strategy
 * para sistemas de autenticación con diferentes métodos
 */
public class DemostracionStrategy {

    private static Scanner scanner = new Scanner(System.in);
    private static GestorDeAutenticacion gestor = new GestorDeAutenticacion();

    public static void main(String[] args) {
        System.out.println("🚀 DEMOSTRACIÓN DEL PATRÓN STRATEGY");
        System.out.println("Sistema de Autenticación con Múltiples Métodos");
        System.out.println("=".repeat(60));

        mostrarCredencialesValidas();

        boolean continuar = true;

        while (continuar) {
            mostrarMenu();
            int opcion = leerOpcion();

            switch (opcion) {
                case 1:
                    probarAutenticacionPassword();
                    break;
                case 2:
                    probarAutenticacionHuella();
                    break;
                case 3:
                    probarAutenticacionOTP();
                    break;
                case 4:
                    mostrarInformacionEstrategia();
                    break;
                case 5:
                    mostrarCredencialesValidas();
                    break;
                case 0:
                    continuar = false;
                    System.out.println("👋 ¡Gracias por probar el patrón Strategy!");
                    break;
                default:
                    System.out.println("❌ Opción inválida");
            }

            if (continuar) {
                System.out.println("\nPresiona Enter para continuar...");
                scanner.nextLine();
            }
        }

        scanner.close();
    }

    private static void mostrarMenu() {
        System.out.println("\n" + "=".repeat(60));
        System.out.println("🎯 MENÚ DE OPCIONES");
        System.out.println("=".repeat(60));
        System.out.println("1. 🔐 Autenticación por Usuario y Contraseña");
        System.out.println("2. 👆 Autenticación por Huella Digital");
        System.out.println("3. 📱 Autenticación por Código OTP");
        System.out.println("4. ℹ️  Mostrar estrategia actual");
        System.out.println("5. 📋 Mostrar credenciales válidas");
        System.out.println("0. 🚪 Salir");
        System.out.println("=".repeat(60));
        System.out.print("Selecciona una opción: ");
    }

    private static int leerOpcion() {
        try {
            int opcion = Integer.parseInt(scanner.nextLine());
            return opcion;
        } catch (NumberFormatException e) {
            return -1;
        }
    }

    private static void probarAutenticacionPassword() {
        // Cambiar estrategia a autenticación por contraseña
        gestor.cambiarEstrategia(new AutenticacionPasswordStrategy());

        System.out.print("Ingresa el usuario: ");
        String usuario = scanner.nextLine();

        System.out.print("Ingresa la contraseña: ");
        String password = scanner.nextLine();

        gestor.iniciarSesion(usuario, password);
    }

    private static void probarAutenticacionHuella() {
        // Cambiar estrategia a autenticación por huella
        gestor.cambiarEstrategia(new AutenticacionHuellaStrategy());

        System.out.print("Ingresa el usuario: ");
        String usuario = scanner.nextLine();

        System.out.print("Ingresa el código de huella digital: ");
        String huella = scanner.nextLine();

        gestor.iniciarSesion(usuario, huella);
    }

    private static void probarAutenticacionOTP() {
        // Cambiar estrategia a autenticación por OTP
        gestor.cambiarEstrategia(new AutenticacionOTPStrategy());

        System.out.print("Ingresa el usuario: ");
        String usuario = scanner.nextLine();

        System.out.print("Ingresa el código OTP (6 dígitos): ");
        String otp = scanner.nextLine();

        gestor.iniciarSesion(usuario, otp);
    }

    private static void mostrarInformacionEstrategia() {
        System.out.println("\n" + "=".repeat(50));
        System.out.println("ℹ️  INFORMACIÓN DE LA ESTRATEGIA ACTUAL");
        System.out.println("=".repeat(50));
        System.out.println(gestor.getInformacionEstrategiaActual());
        System.out.println("=".repeat(50));
    }

    private static void mostrarCredencialesValidas() {
        System.out.println("\n" + "=".repeat(60));
        System.out.println("📋 CREDENCIALES VÁLIDAS PARA PRUEBAS");
        System.out.println("=".repeat(60));
        System.out.println("🔐 USUARIO Y CONTRASEÑA:");
        System.out.println("   • Usuario: admin   | Contraseña: 123456");
        System.out.println("   • Usuario: user    | Contraseña: password");
        System.out.println();
        System.out.println("👆 HUELLA DIGITAL:");
        System.out.println("   • Usuario: admin   | Huella: HUELLA12345");
        System.out.println("   • Usuario: user    | Huella: HUELLA67890");
        System.out.println();
        System.out.println("📱 CÓDIGO OTP:");
        System.out.println("   • Usuario: admin   | OTP: 123456");
        System.out.println("   • Usuario: user    | OTP: 654321");
        System.out.println("=".repeat(60));
    }
}