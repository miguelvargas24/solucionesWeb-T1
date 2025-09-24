package strategy;

/**
 * Estrategia concreta para autenticación por código OTP (One Time Password)
 */
public class AutenticacionOTPStrategy implements AutenticacionStrategy {

    @Override
    public boolean autenticar(String usuario, String credencial) {
        // Simulación de validación de código OTP

        if (usuario == null || usuario.trim().isEmpty()) {
            System.out.println("❌ Error: Usuario no puede estar vacío");
            return false;
        }

        if (credencial == null || credencial.length() != 6) {
            System.out.println("❌ Error: Código OTP debe tener exactamente 6 dígitos");
            return false;
        }

        // Verificamos que sea solo números
        if (!credencial.matches("\\d{6}")) {
            System.out.println("❌ Error: Código OTP debe contener solo números");
            return false;
        }

        // Simulamos algunos códigos OTP válidos
        if (usuario.equals("admin") && credencial.equals("123456")) {
            System.out.println("✅ Autenticación exitosa con código OTP");
            System.out.println("📱 Usuario: " + usuario + " autenticado con código OTP");
            return true;
        } else if (usuario.equals("user") && credencial.equals("654321")) {
            System.out.println("✅ Autenticación exitosa con código OTP");
            System.out.println("📱 Usuario: " + usuario + " autenticado con código OTP");
            return true;
        }

        System.out.println("❌ Código OTP inválido o expirado");
        return false;
    }

    @Override
    public String getNombreMetodo() {
        return "Autenticación por Código OTP";
    }

    @Override
    public String getTipoCredencial() {
        return "Código OTP (6 dígitos)";
    }
}