package strategy;

/**
 * Clase Context que utiliza las diferentes estrategias de autenticación
 * Esta clase demuestra el patrón Strategy permitiendo cambiar
 * el método de autenticación en tiempo de ejecución
 */
public class GestorDeAutenticacion {

    private AutenticacionStrategy estrategiaActual;

    /**
     * Constructor por defecto
     */
    public GestorDeAutenticacion() {
        // Por defecto usa autenticación por contraseña
        this.estrategiaActual = new AutenticacionPasswordStrategy();
    }

    /**
     * Constructor que permite establecer una estrategia inicial
     * 
     * @param estrategia Estrategia de autenticación a usar
     */
    public GestorDeAutenticacion(AutenticacionStrategy estrategia) {
        this.estrategiaActual = estrategia;
    }

    /**
     * Cambia la estrategia de autenticación en tiempo de ejecución
     * Aquí es donde se demuestra la flexibilidad del patrón Strategy
     * 
     * @param nuevaEstrategia Nueva estrategia a utilizar
     */
    public void cambiarEstrategia(AutenticacionStrategy nuevaEstrategia) {
        this.estrategiaActual = nuevaEstrategia;
        System.out.println("🔄 Estrategia cambiada a: " + nuevaEstrategia.getNombreMetodo());
    }

    /**
     * Intenta autenticar un usuario usando la estrategia actual
     * 
     * @param usuario    Usuario a autenticar
     * @param credencial Credencial del usuario
     * @return true si la autenticación es exitosa
     */
    public boolean iniciarSesion(String usuario, String credencial) {
        System.out.println("\n" + "=".repeat(50));
        System.out.println("🔐 INTENTANDO AUTENTICACIÓN");
        System.out.println("Método: " + estrategiaActual.getNombreMetodo());
        System.out.println("Usuario: " + usuario);
        System.out.println("Tipo de credencial: " + estrategiaActual.getTipoCredencial());
        System.out.println("-".repeat(50));

        boolean resultado = estrategiaActual.autenticar(usuario, credencial);

        System.out.println("=".repeat(50) + "\n");
        return resultado;
    }

    /**
     * Obtiene información sobre la estrategia actual
     * 
     * @return Información de la estrategia actual
     */
    public String getInformacionEstrategiaActual() {
        return "Método actual: " + estrategiaActual.getNombreMetodo() +
                " (Requiere: " + estrategiaActual.getTipoCredencial() + ")";
    }

    /**
     * Obtiene la estrategia actual
     * 
     * @return Estrategia actual
     */
    public AutenticacionStrategy getEstrategiaActual() {
        return estrategiaActual;
    }
}