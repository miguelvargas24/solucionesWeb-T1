package strategy;

/**
 * Interfaz Strategy para diferentes métodos de autenticación
 */
public interface AutenticacionStrategy {

    /**
     * Método para autenticar un usuario
     * 
     * @param usuario    Usuario a autenticar
     * @param credencial Credencial del usuario (password, huella, código OTP, etc.)
     * @return true si la autenticación es exitosa, false en caso contrario
     */
    boolean autenticar(String usuario, String credencial);

    /**
     * Obtiene el nombre del método de autenticación
     * 
     * @return Nombre del método
     */
    String getNombreMetodo();

    /**
     * Obtiene el tipo de credencial requerida
     * 
     * @return Tipo de credencial
     */
    String getTipoCredencial();
}