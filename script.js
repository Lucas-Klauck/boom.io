// Sistema de partículas otimizado com explosão cinematográfica
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.magicBtn = document.getElementById('magicBtn');
        this.finalText = document.getElementById('finalText');
        
        this.particles = [];
        this.isExploding = false;
        this.animationId = null;
        this.backgroundColor = { r: 0, g: 0, b: 0 };
        this.targetBackgroundColor = { r: 15, g: 5, b: 25 };
        
        this.init();
    }
    
    // Inicialização do sistema
    init() {
        this.setupCanvas();
        this.setupEventListeners();
        this.animate();
    }
    
    // Configurar canvas
    setupCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });
    }
    
    // Configurar eventos
    setupEventListeners() {
        this.magicBtn.addEventListener('click', () => {
            this.handleButtonClick();
        });
    }
    
    // Lidar com clique no botão
    handleButtonClick() {
        // Adicionar classe de tremor
        this.magicBtn.classList.add('clicked');
        
        // Criar flash branco rápido
        this.createFlash();
        
        // Esconder botão após 200ms
        setTimeout(() => {
            this.magicBtn.style.display = 'none';
        }, 200);
        
        // Iniciar explosão em ondas otimizadas
        this.createExplosion(180);  // Primeira onda
        setTimeout(() => this.createExplosion(160), 120);  // Segunda onda
        setTimeout(() => this.createExplosion(140), 240);  // Terceira onda
        
        // Iniciar transição de fundo
        this.startBackgroundTransition();
        
        // Mostrar texto final após 2.8s
        setTimeout(() => {
            this.finalText.classList.add('visible');
            this.finalText.textContent = 'meu coração explode de saudade de você';
        }, 2800);
    }
    
    // Criar efeito de flash branco rápido
    createFlash() {
        const flashOverlay = document.createElement('div');
        flashOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: white;
            z-index: 100;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.08s ease-out;
        `;
        document.body.appendChild(flashOverlay);
        
        // Ativar flash
        setTimeout(() => {
            flashOverlay.style.opacity = '0.9';
        }, 5);
        
        // Remover flash
        setTimeout(() => {
            flashOverlay.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(flashOverlay);
            }, 80);
        }, 120);
    }
    
    // Criar explosão de partículas
    createExplosion(count) {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        for (let i = 0; i < count; i++) {
            this.particles.push(new Particle(centerX, centerY));
        }
    }
    
    // Iniciar transição suave de fundo
    startBackgroundTransition() {
        const transitionDuration = 3000; // 3 segundos para transição mais suave
        const startTime = Date.now();
        
        const transition = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / transitionDuration, 1);
            
            // Interpolação suave de cores
            this.backgroundColor.r = this.lerp(0, 15, progress);
            this.backgroundColor.g = this.lerp(0, 5, progress);
            this.backgroundColor.b = this.lerp(0, 25, progress);
            
            if (progress < 1) {
                requestAnimationFrame(transition);
            }
        };
        
        transition();
    }
    
    // Interpolação linear para transições suaves
    lerp(start, end, progress) {
        return start + (end - start) * progress;
    }
    
    // Animação principal otimizada
    animate() {
        // Efeito de rastro cinematográfico (não limpar totalmente)
        this.ctx.fillStyle = `rgba(${this.backgroundColor.r}, ${this.backgroundColor.g}, ${this.backgroundColor.b}, 0.08)`;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Atualizar e desenhar partículas
        this.particles = this.particles.filter(particle => {
            particle.update();
            particle.draw(this.ctx);
            return particle.life > 0;
        });
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
}

// Classe de partícula otimizada
class Particle {
    constructor(x, y) {
        // Posição inicial
        this.x = x;
        this.y = y;
        
        // Velocidade inicial aleatória
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 12 + 8;
        
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        
        // Propriedades visuais
        this.size = Math.random() * 4 + 1.5;
        this.originalSize = this.size;
        
        // Cor (branco, rosa suave, azul suave)
        const colorType = Math.random();
        if (colorType < 0.33) {
            // Branco
            this.color = { r: 255, g: 255, b: 255 };
        } else if (colorType < 0.66) {
            // Rosa suave
            this.color = { r: 255, g: 200, b: 210 };
        } else {
            // Azul suave
            this.color = { r: 180, g: 220, b: 255 };
        }
        
        // Vida e decaimento lento para duração maior
        this.life = 1.0;
        this.decay = Math.random() * 0.002 + 0.0008;
    }
    
    // Atualizar física da partícula
    update() {
        // Aplicar leve desaceleração (fricção)
        this.vx *= 0.992;
        this.vy *= 0.992;
        
        // Aplicar gravidade leve
        this.vy += 0.015;
        
        // Atualizar posição com base na velocidade
        this.x += this.vx;
        this.y += this.vy;
        
        // Diminuir vida com decay lento
        this.life -= this.decay;
        
        // Reduzir tamanho proporcional à vida
        this.size = this.originalSize * Math.max(0.3, this.life);
    }
    
    // Desenhar partícula com brilho
    draw(ctx) {
        ctx.save();
        
        // Controlar opacidade com base na vida
        ctx.globalAlpha = this.life;
        
        // Configurar brilho
        const colorString = `rgb(${this.color.r}, ${this.color.g}, ${this.color.b})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = colorString;
        
        // Desenhar partícula principal
        ctx.fillStyle = colorString;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Adicionar centro mais brilhante para efeito de glow
        ctx.globalAlpha = this.life * 0.6;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

// Inicializar sistema quando carregar a página
document.addEventListener('DOMContentLoaded', () => {
    new ParticleSystem();
});
