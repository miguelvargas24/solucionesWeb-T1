import { Component, signal, ElementRef, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthenticationService, AuthResult } from './services/authentication.service';

// Interface para el log
interface LogEntry {
  success: boolean;
  strategy: string;
  user: string;
  timestamp: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  private elementRef = inject(ElementRef);
  private authService = inject(AuthenticationService);
  private platformId = inject(PLATFORM_ID);
  
  protected readonly title = signal('Strategy Pattern - Sistema de Autenticación');
  
  // Propiedades del componente
  selectedStrategy: string = 'password';
  showResult: boolean = false;
  authResult: AuthResult | null = null;
  generatedOTP: string = '';
  activityLogs: LogEntry[] = [];
  isLoading: boolean = false;

  ngAfterViewInit() {
    // Solo ejecutar manipulación DOM en el navegador
    if (isPlatformBrowser(this.platformId)) {
      this.initializeDOMAnimations();
      this.setupKeyboardListeners();
    }
  }

  // Método para seleccionar estrategia con DOM manipulation
  selectStrategy(strategy: string) {
    // Actualizar estrategia seleccionada
    this.selectedStrategy = strategy;

    // Solo ejecutar manipulación DOM en el navegador
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // Remover clase active de todos los botones
    const buttons = this.elementRef.nativeElement.querySelectorAll('.strategy-btn');
    buttons.forEach((btn: HTMLElement) => {
      btn.classList.remove('active');
      this.animateButton(btn, false);
    });

    // Agregar clase active al botón seleccionado
    const selectedButton = this.elementRef.nativeElement.querySelector(`#${strategy}-btn`);
    if (selectedButton) {
      selectedButton.classList.add('active');
      this.animateButton(selectedButton, true);
    }

    // Animar transición de formularios
    this.animateFormTransition(strategy);

    // Limpiar campos de entrada
    this.clearInputFields();

    // Ocultar resultado anterior
    this.hideResult();
  }

  // Método de autenticación usando el servicio (simula lógica Java)
  async authenticate(strategy: string, username: string, credential: string) {
    // Mostrar estado de carga
    this.isLoading = true;
    this.addLoadingEffect();

    try {
      // Usar el servicio de autenticación (que implementa el patrón Strategy)
      const result = await this.authService.authenticateAsync(strategy, username, credential);
      
      // Mostrar resultado
      this.authResult = result;
      this.showResult = true;

      // Agregar al log
      this.addToLog(result.success, strategy, username);

      // Animaciones basadas en el resultado
      if (result.success) {
        this.animateSuccess();
      } else {
        this.animateError();
      }

      // Efectos DOM adicionales
      this.addAuthenticationEffects(result.success);

    } catch (error) {
      // Manejar errores
      this.authResult = {
        success: false,
        strategy: this.getStrategyName(strategy),
        user: username,
        message: 'Error en el sistema de autenticación',
        timestamp: new Date().toLocaleString()
      };
      this.showResult = true;
      this.animateError();
    } finally {
      // Ocultar estado de carga
      this.isLoading = false;
      this.removeLoadingEffect();
      
      // Scroll al resultado después de un breve delay
      setTimeout(() => {
        const resultElement = this.elementRef.nativeElement.querySelector('#result-container');
        if (resultElement) {
          resultElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }

  // Generar código OTP usando el servicio
  generateOTP() {
    const otp = this.authService.generateOTP();
    this.generatedOTP = otp;

    // Solo ejecutar animaciones en el navegador
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // Animación del código generado
    const otpElement = this.elementRef.nativeElement.querySelector('#generated-otp');
    if (otpElement) {
      otpElement.style.opacity = '0';
      otpElement.style.transform = 'scale(0.8)';
      
      setTimeout(() => {
        otpElement.style.transition = 'all 0.3s ease';
        otpElement.style.opacity = '1';
        otpElement.style.transform = 'scale(1)';
      }, 100);
    }

    // Auto-rellenar el campo OTP después de 1 segundo
    setTimeout(() => {
      const otpInput = this.elementRef.nativeElement.querySelector('#otp') as HTMLInputElement;
      if (otpInput) {
        otpInput.value = otp;
        otpInput.focus();
        this.animateInput(otpInput);
      }
    }, 1000);
  }

  // Limpiar log de actividades
  clearLog() {
    this.activityLogs = [];
    
    // Solo ejecutar animaciones en el navegador
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    
    // Animación de limpieza
    const logContainer = this.elementRef.nativeElement.querySelector('#activity-log');
    if (logContainer) {
      logContainer.style.opacity = '0.5';
      setTimeout(() => {
        logContainer.style.opacity = '1';
      }, 300);
    }
  }

  // Métodos privados para DOM manipulation

  private initializeDOMAnimations() {
    // Solo ejecutar animaciones en el navegador
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // Animación de entrada para elementos
    const elements = this.elementRef.nativeElement.querySelectorAll('.info-card, .strategy-btn, .form-container');
    elements.forEach((element: HTMLElement, index: number) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        element.style.transition = 'all 0.5s ease';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }, index * 100);
    });
  }

  private animateButton(button: HTMLElement, isActive: boolean) {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    
    if (isActive) {
      button.style.transform = 'scale(1.05)';
      button.style.boxShadow = '0 4px 15px rgba(0, 123, 255, 0.3)';
    } else {
      button.style.transform = 'scale(1)';
      button.style.boxShadow = 'none';
    }
  }

  private animateFormTransition(strategy: string) {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    
    const forms = this.elementRef.nativeElement.querySelectorAll('.form-container');
    
    forms.forEach((form: HTMLElement) => {
      form.style.opacity = '0';
      form.style.transform = 'translateX(-20px)';
    });

    setTimeout(() => {
      const activeForm = this.elementRef.nativeElement.querySelector(`#${strategy}-form`);
      if (activeForm) {
        activeForm.style.transition = 'all 0.3s ease';
        activeForm.style.opacity = '1';
        activeForm.style.transform = 'translateX(0)';
      }
    }, 150);
  }

  private animateSuccess() {
    const resultContainer = this.elementRef.nativeElement.querySelector('#result-container');
    if (resultContainer) {
      resultContainer.style.animation = 'successPulse 0.6s ease';
    }
  }

  private animateError() {
    const resultContainer = this.elementRef.nativeElement.querySelector('#result-container');
    if (resultContainer) {
      resultContainer.style.animation = 'errorShake 0.6s ease';
    }
  }

  private animateInput(input: HTMLInputElement) {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    
    input.style.borderColor = '#007bff';
    input.style.boxShadow = '0 0 5px rgba(0, 123, 255, 0.5)';
    
    setTimeout(() => {
      input.style.borderColor = '';
      input.style.boxShadow = '';
    }, 1000);
  }

  private addAuthenticationEffects(success: boolean) {
    // Solo ejecutar efectos en el navegador
    if (!isPlatformBrowser(this.platformId) || typeof document === 'undefined') {
      return;
    }

    // Crear efecto de partículas
    const container = this.elementRef.nativeElement.querySelector('.auth-container');
    if (!container) return;

    const particle = document.createElement('div');
    particle.className = success ? 'success-particle' : 'error-particle';
    particle.textContent = success ? '✨' : '💥';
    
    particle.style.position = 'absolute';
    particle.style.fontSize = '2rem';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '1000';
    particle.style.left = '50%';
    particle.style.top = '30%';
    particle.style.transform = 'translate(-50%, -50%)';
    particle.style.opacity = '1';
    
    container.appendChild(particle);
    
    // Animar partícula
    setTimeout(() => {
      particle.style.transition = 'all 1s ease';
      particle.style.transform = 'translate(-50%, -200px) scale(2)';
      particle.style.opacity = '0';
    }, 100);
    
    // Remover partícula
    setTimeout(() => {
      if (container.contains(particle)) {
        container.removeChild(particle);
      }
    }, 1100);
  }

  private addLoadingEffect() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    
    const authForm = this.elementRef.nativeElement.querySelector('.auth-form');
    if (authForm) {
      authForm.classList.add('loading');
    }
  }

  private removeLoadingEffect() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    
    const authForm = this.elementRef.nativeElement.querySelector('.auth-form');
    if (authForm) {
      authForm.classList.remove('loading');
    }
  }

  private setupKeyboardListeners() {
    // Verificar que estamos en el navegador antes de usar document
    if (isPlatformBrowser(this.platformId) && typeof document !== 'undefined') {
      document.addEventListener('keydown', (event) => {
        // Atajos de teclado
        if (event.ctrlKey) {
          switch(event.key) {
            case '1':
              event.preventDefault();
              this.selectStrategy('password');
              break;
            case '2':
              event.preventDefault();
              this.selectStrategy('fingerprint');
              break;
            case '3':
              event.preventDefault();
              this.selectStrategy('otp');
              break;
          }
        }
      });
    }
  }

  private clearInputFields() {
    const inputs = this.elementRef.nativeElement.querySelectorAll('input');
    inputs.forEach((input: HTMLInputElement) => {
      input.value = '';
    });
  }

  private hideResult() {
    this.showResult = false;
  }



  private addToLog(success: boolean, strategy: string, user: string) {
    const logEntry: LogEntry = {
      success,
      strategy: this.getStrategyName(strategy),
      user,
      timestamp: new Date().toLocaleTimeString()
    };
    
    this.activityLogs.unshift(logEntry);
    
    // Limitar a 10 entradas
    if (this.activityLogs.length > 10) {
      this.activityLogs = this.activityLogs.slice(0, 10);
    }
  }

  private getStrategyName(strategy: string): string {
    const names = {
      'password': 'Contraseña',
      'fingerprint': 'Huella Digital',
      'otp': 'Código OTP'
    };
    return names[strategy as keyof typeof names] || strategy;
  }
}
