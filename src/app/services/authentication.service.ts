import { Injectable } from '@angular/core';

// Interfaces que replican la lógica Java
export interface AuthenticationStrategy {
  autenticar(usuario: string, credencial: string): boolean;
  getNombreMetodo(): string;
  getTipoCredencial(): string;
}

export interface AuthResult {
  success: boolean;
  strategy: string;
  user: string;
  message: string;
  timestamp: string;
}

// Implementación de las estrategias (replicando la lógica Java)
class AutenticacionPasswordStrategy implements AuthenticationStrategy {
  private validCredentials = [
    { username: 'admin', password: '123456' },
    { username: 'user', password: 'password' }
  ];

  autenticar(usuario: string, credencial: string): boolean {
    return this.validCredentials.some(cred => 
      cred.username === usuario && cred.password === credencial
    );
  }

  getNombreMetodo(): string {
    return 'Autenticación por Contraseña';
  }

  getTipoCredencial(): string {
    return 'password';
  }
}

class AutenticacionHuellaStrategy implements AuthenticationStrategy {
  private validFingerprints = [
    { username: 'admin', fingerprint: 'ABC123' },
    { username: 'user', fingerprint: 'XYZ789' }
  ];

  autenticar(usuario: string, credencial: string): boolean {
    return this.validFingerprints.some(cred => 
      cred.username === usuario && cred.fingerprint === credencial
    );
  }

  getNombreMetodo(): string {
    return 'Autenticación Biométrica';
  }

  getTipoCredencial(): string {
    return 'fingerprint';
  }
}

class AutenticacionOTPStrategy implements AuthenticationStrategy {
  private validOTPs = [
    { username: 'admin', otp: '123456' },
    { username: 'user', otp: '654321' }
  ];

  autenticar(usuario: string, credencial: string): boolean {
    return this.validOTPs.some(cred => 
      cred.username === usuario && cred.otp === credencial
    );
  }

  getNombreMetodo(): string {
    return 'Autenticación OTP';
  }

  getTipoCredencial(): string {
    return 'otp';
  }
}

// Gestor de Autenticación (Context del patrón Strategy)
class GestorDeAutenticacion {
  private strategy: AuthenticationStrategy;

  constructor(strategy: AuthenticationStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: AuthenticationStrategy): void {
    this.strategy = strategy;
  }

  ejecutarAutenticacion(usuario: string, credencial: string): AuthResult {
    const startTime = performance.now();
    const success = this.strategy.autenticar(usuario, credencial);
    const endTime = performance.now();
    
    return {
      success,
      strategy: this.strategy.getNombreMetodo(),
      user: usuario,
      message: success 
        ? `Autenticación exitosa en ${Math.round(endTime - startTime)}ms`
        : 'Credenciales inválidas',
      timestamp: new Date().toLocaleString()
    };
  }

  obtenerInformacionEstrategia(): string {
    return `Método actual: ${this.strategy.getNombreMetodo()} - Tipo: ${this.strategy.getTipoCredencial()}`;
  }
}

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private passwordStrategy = new AutenticacionPasswordStrategy();
  private fingerprintStrategy = new AutenticacionHuellaStrategy();
  private otpStrategy = new AutenticacionOTPStrategy();
  private gestor: GestorDeAutenticacion;

  constructor() {
    // Inicializar con estrategia por defecto
    this.gestor = new GestorDeAutenticacion(this.passwordStrategy);
  }

  // Método principal que replica la funcionalidad Java
  authenticate(strategyType: string, usuario: string, credencial: string): AuthResult {
    // Cambiar estrategia dinámicamente (patrón Strategy en acción)
    switch(strategyType) {
      case 'password':
        this.gestor.setStrategy(this.passwordStrategy);
        break;
      case 'fingerprint':
        this.gestor.setStrategy(this.fingerprintStrategy);
        break;
      case 'otp':
        this.gestor.setStrategy(this.otpStrategy);
        break;
      default:
        throw new Error(`Estrategia no válida: ${strategyType}`);
    }

    // Validar entrada
    if (!usuario.trim() || !credencial.trim()) {
      return {
        success: false,
        strategy: this.gestor.obtenerInformacionEstrategia(),
        user: usuario,
        message: 'Usuario y credencial son requeridos',
        timestamp: new Date().toLocaleString()
      };
    }

    // Ejecutar autenticación usando la estrategia seleccionada
    return this.gestor.ejecutarAutenticacion(usuario, credencial);
  }

  // Obtener información de la estrategia actual
  getCurrentStrategyInfo(): string {
    return this.gestor.obtenerInformacionEstrategia();
  }

  // Generar código OTP (funcionalidad adicional)
  generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  // Obtener credenciales válidas para demostración
  getValidCredentials() {
    return {
      password: [
        { username: 'admin', credential: '123456' },
        { username: 'user', credential: 'password' }
      ],
      fingerprint: [
        { username: 'admin', credential: 'ABC123' },
        { username: 'user', credential: 'XYZ789' }
      ],
      otp: [
        { username: 'admin', credential: '123456' },
        { username: 'user', credential: '654321' }
      ]
    };
  }

  // Simular tiempo de procesamiento para diferentes estrategias
  private simulateProcessingTime(strategyType: string): Promise<void> {
    const times = {
      password: 100,
      fingerprint: 500,
      otp: 300
    };
    
    const delay = times[strategyType as keyof typeof times] || 200;
    return new Promise(resolve => setTimeout(resolve, delay));
  }

  // Método asíncrono para autenticación con simulación de tiempo real
  async authenticateAsync(strategyType: string, usuario: string, credencial: string): Promise<AuthResult> {
    await this.simulateProcessingTime(strategyType);
    return this.authenticate(strategyType, usuario, credencial);
  }
}