package strategy;

/**
 * Estrategia concreta para autenticación por huella digital
 */
public class AutenticacionHuellaStrategy implements AutenticacionStrategy {

    @Override
    public boolean autenticar(String usuario, String credencial) {
        // Simulación de validación de huella digital

        if (usuario == null || usuario.trim().isEmpty()) {
            System.out.println("❌ Error: Usuario no puede estar vacío");
            return false;
        }

        if (credencial == null || credencial.length() < 10) {
            System.out.println("❌ Error: Huella digital inválida (código muy corto)");
            return false;
        }

        // Simulamos algunas huellas válidas
        if (usuario.equals("admin") && credencial.equals("HUELLA12345")) {
            System.out.println("✅ Autenticación exitosa con huella digital");
            System.out.println("👆 Usuario: " + usuario + " autenticado por huella digital");
            return true;
        } else if (usuario.equals("user") && credencial.equals("HUELLA67890")) {
            System.out.println("✅ Autenticación exitosa con huella digital");
            System.out.println("👆 Usuario: " + usuario + " autenticado por huella digital");
            return true;
        }

        System.out.println("❌ Huella digital no reconocida");
        return false;
    }

    @Override
    public String getNombreMetodo() {
        return "Autenticación por Huella Digital";
    }

    @Override
    public String getTipoCredencial() {
        return "Huella Digital";
    }
}