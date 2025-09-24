package strategy;

/**
 * Estrategia concreta para autenticación por usuario y contraseña
 */
public class AutenticacionPasswordStrategy implements AutenticacionStrategy {

    @Override
    public boolean autenticar(String usuario, String credencial) {
        // Simulación de validación de usuario y contraseña
        // En un sistema real, esto consultaría una base de datos

        if (usuario == null || usuario.trim().isEmpty()) {
            System.out.println("❌ Error: Usuario no puede estar vacío");
            return false;
        }

        if (credencial == null || credencial.length() < 6) {
            System.out.println("❌ Error: Contraseña debe tener al menos 6 caracteres");
            return false;
        }

        // Simulamos algunos usuarios válidos
        if (usuario.equals("admin") && credencial.equals("123456")) {
            System.out.println("✅ Autenticación exitosa con usuario y contraseña");
            System.out.println("🔐 Usuario: " + usuario + " autenticado correctamente");
            return true;
        } else if (usuario.equals("user") && credencial.equals("password")) {
            System.out.println("✅ Autenticación exitosa con usuario y contraseña");
            System.out.println("🔐 Usuario: " + usuario + " autenticado correctamente");
            return true;
        }

        System.out.println("❌ Credenciales incorrectas");
        return false;
    }

    @Override
    public String getNombreMetodo() {
        return "Autenticación por Usuario y Contraseña";
    }

    @Override
    public String getTipoCredencial() {
        return "Contraseña";
    }
}