<x-layouts.app title="Criar conta | Biscolim">
    <x-slot:head>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.3/font/bootstrap-icons.css">
    </x-slot:head>

    <x-slot:navigation>
        <a href="{{ route('inicio') }}">Início</a>
        <a href="{{ route('usuario.login') }}">Entrar</a>
        <a href="{{ route('usuarios.cadastro') }}">Criar conta</a>
    </x-slot:navigation>

    <style>
        .registration-page {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px 0;
        }
        .register-card {
            max-width: 500px;
            width: 100%;
            padding: 2.5rem;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            background: white;
            margin: 0 auto;
        }
        .register-card .logo {
            text-align: center;
            margin-bottom: 1.5rem;
        }
        .register-card .logo i {
            font-size: 3.5rem;
            color: #667eea;
            background: linear-gradient(135deg, #667eea, #764ba2);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .register-card h2 {
            text-align: center;
            font-weight: 700;
            color: #2d3748;
            margin-bottom: 0.25rem;
        }
        .register-card .subtitle {
            text-align: center;
            color: #718096;
            margin-bottom: 2rem;
            font-size: 0.95rem;
        }
        .form-label {
            font-weight: 600;
            color: #2d3748;
            font-size: 0.9rem;
        }
        .form-control, .input-group-text {
            border-radius: 10px;
            border: 2px solid #e2e8f0;
            transition: all 0.2s;
        }
        .form-control:focus, .input-group:focus-within .input-group-text {
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
        }
        .input-group-text {
            background: white;
            border-right: none;
            color: #718096;
        }
        .input-group .form-control {
            border-left: none;
        }
        .input-group .form-control:focus {
            border-left: none;
        }
        .input-group:focus-within .input-group-text {
            border-color: #667eea;
        }
        .password-toggle {
            cursor: pointer;
            background: white;
            border-left: none;
            border-radius: 0 10px 10px 0;
        }
        .password-toggle:hover {
            background: #f7fafc;
        }
        .btn-register {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border: none;
            padding: 0.75rem;
            font-weight: 600;
            font-size: 1rem;
            border-radius: 10px;
            transition: all 0.3s;
        }
        .btn-register:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
        }
        .btn-register:active {
            transform: translateY(0);
        }
        .footer-text {
            text-align: center;
            margin-top: 1.5rem;
            color: #718096;
            font-size: 0.95rem;
        }
        .footer-text a {
            color: #667eea;
            text-decoration: none;
            font-weight: 600;
        }
        .footer-text a:hover {
            text-decoration: underline;
        }
        .alert {
            border-radius: 10px;
            border: none;
        }
        .password-strength {
            height: 4px;
            margin-top: 8px;
            border-radius: 4px;
            background: #e2e8f0;
            transition: all 0.3s;
        }
        .password-strength .bar {
            height: 100%;
            border-radius: 4px;
            transition: all 0.3s;
            width: 0%;
        }
        .form-text {
            font-size: 0.8rem;
            color: #718096;
        }
        .input-group .form-control.is-invalid {
            border-color: #fc8181;
        }
        .input-group .form-control.is-invalid + .input-group-text {
            border-color: #fc8181;
        }
        .input-group .form-control.is-valid {
            border-color: #68d391;
        }
        .input-group .form-control.is-valid + .input-group-text {
            border-color: #68d391;
        }
        @media (max-width: 576px) {
            .register-card {
                padding: 1.5rem;
            }
        }
    </style>
    <div class="registration-page">
    <div class="container">
        <div class="register-card">
            <!-- Logo -->
            <div class="logo">
                <i class="bi bi-person-plus"></i>
            </div>
            
            <h2>Criar Conta</h2>
            <p class="subtitle">Preencha os dados abaixo para se cadastrar</p>

            <!-- Mensagem de sucesso/erro -->
            <div id="messageAlert" style="display: none;" class="alert alert-success">
                <i class="bi bi-check-circle-fill me-2"></i>
                <span id="messageText"></span>
            </div>

            <!-- Formulário -->
            <form id="registerForm" method="POST" action="{{ url('/api/usuarios') }}" novalidate>
                @csrf
                <!-- Nome -->
                <div class="mb-3">
                    <label for="nome" class="form-label">
                        <i class="bi bi-person me-1"></i>Nome Completo
                    </label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-person"></i></span>
                        <input type="text" class="form-control" id="nome" name="nome" 
                               placeholder="Digite seu nome completo" required>
                    </div>
                    <div class="invalid-feedback">
                        Por favor, digite seu nome completo.
                    </div>
                </div>

                <!-- Email -->
                <div class="mb-3">
                    <label for="email" class="form-label">
                        <i class="bi bi-envelope me-1"></i>E-mail
                    </label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-envelope"></i></span>
                        <input type="email" class="form-control" id="email" name="email" 
                               placeholder="seu@email.com" required>
                    </div>
                    <div class="invalid-feedback">
                        Por favor, digite um e-mail válido.
                    </div>
                </div>

                <!-- Número -->
                <div class="mb-3">
                    <label for="numero" class="form-label">
                        <i class="bi bi-phone me-1"></i>Número de Telefone
                    </label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-phone"></i></span>
                        <input type="tel" class="form-control" id="numero" name="numero" 
                               placeholder="(11) 99999-9999" required>
                    </div>
                    <div class="invalid-feedback">
                        Por favor, digite um número de telefone válido.
                    </div>
                    <small class="form-text">Exemplo: (11) 99999-9999</small>
                </div>

                <!-- Senha -->
                <div class="mb-3">
                    <label for="senha" class="form-label">
                        <i class="bi bi-lock me-1"></i>Senha
                    </label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-lock"></i></span>
                        <input type="password" class="form-control" id="senha" name="senha" 
                               placeholder="Mínimo 6 caracteres" minlength="6" required>
                        <span class="input-group-text password-toggle" onclick="togglePassword()">
                            <i class="bi bi-eye" id="toggleIcon"></i>
                        </span>
                    </div>
                    <div class="invalid-feedback">
                        A senha deve ter pelo menos 6 caracteres.
                    </div>
                    <div class="password-strength">
                        <div class="bar" id="passwordStrengthBar"></div>
                    </div>
                    <small class="form-text" id="passwordStrengthText">Digite uma senha forte</small>
                </div>

                <!-- Botão -->
                <input type="hidden" id="cargo" name="cargo" value="usuario">

                <button type="submit" class="btn btn-register w-100 text-white" id="submitBtn">
                    <i class="bi bi-person-plus me-2"></i>Cadastrar
                </button>

                <!-- Separador -->
                <div class="d-flex align-items-center my-3">
                    <hr class="flex-grow-1">
                    <span class="mx-2 text-muted" style="font-size: 0.85rem;">ou</span>
                    <hr class="flex-grow-1">
                </div>

                <!-- Botão Google -->
                <button type="button" class="btn btn-outline-secondary w-100" style="border-radius: 10px;">
                    <i class="bi bi-google me-2"></i>Cadastrar com Google
                </button>
            </form>

            <!-- Rodapé -->
            <div class="footer-text">
                Já tem uma conta? <a href="{{ route('usuario.login') }}">Fazer login</a>
            </div>
        </div>
    </div>

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
    
    <script>
        // Mostrar/Ocultar senha
        function togglePassword() {
            const passwordInput = document.getElementById('senha');
            const toggleIcon = document.getElementById('toggleIcon');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleIcon.className = 'bi bi-eye-slash';
            } else {
                passwordInput.type = 'password';
                toggleIcon.className = 'bi bi-eye';
            }
        }

        // Validação de força da senha
        document.getElementById('senha').addEventListener('input', function() {
            const password = this.value;
            const bar = document.getElementById('passwordStrengthBar');
            const text = document.getElementById('passwordStrengthText');
            
            let strength = 0;
            if (password.length >= 6) strength += 25;
            if (password.length >= 10) strength += 25;
            if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
            if (/\d/.test(password) || /[!@#$%^&*]/.test(password)) strength += 25;
            
            bar.style.width = strength + '%';
            
            if (strength <= 25) {
                bar.style.background = '#fc8181';
                text.textContent = 'Senha fraca';
                text.style.color = '#fc8181';
            } else if (strength <= 50) {
                bar.style.background = '#f6ad55';
                text.textContent = 'Senha média';
                text.style.color = '#f6ad55';
            } else if (strength <= 75) {
                bar.style.background = '#68d391';
                text.textContent = 'Senha boa';
                text.style.color = '#68d391';
            } else {
                bar.style.background = '#48bb78';
                text.textContent = 'Senha forte!';
                text.style.color = '#48bb78';
            }
        });

        // Validação de telefone (máscara simples)
        document.getElementById('numero').addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 0) {
                value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
                value = value.replace(/(\d{5})(\d)/, '$1-$2');
                this.value = value;
            }
        });

        // Submissão do formulário
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação HTML5
            if (!this.checkValidity()) {
                this.classList.add('was-validated');
                return;
            }

            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.innerHTML;
            
            // Desabilitar botão e mostrar loading
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Cadastrando...';

            // Coletar dados
            const dados = {
                nome: document.getElementById('nome').value,
                email: document.getElementById('email').value,
                numero: document.getElementById('numero').value,
                cargo: document.getElementById('cargo').value,
                senha: document.getElementById('senha').value
            };

            // Enviar para o Laravel
            fetch(this.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
                },
                body: JSON.stringify(dados)
            })
            .then(response => response.json())
            .then(data => {
                const alertDiv = document.getElementById('messageAlert');
                const messageText = document.getElementById('messageText');
                
                if (data.message) {
                    alertDiv.className = 'alert alert-success';
                    alertDiv.style.display = 'block';
                    messageText.textContent = data.message;
                    
                    // Limpar formulário
                    document.getElementById('registerForm').reset();
                    document.getElementById('registerForm').classList.remove('was-validated');
                    document.getElementById('passwordStrengthBar').style.width = '0%';
                    document.getElementById('passwordStrengthText').textContent = 'Digite uma senha forte';
                }
            })
            .catch(error => {
                const alertDiv = document.getElementById('messageAlert');
                const messageText = document.getElementById('messageText');
                
                alertDiv.className = 'alert alert-danger';
                alertDiv.style.display = 'block';
                messageText.textContent = 'Erro ao cadastrar. Tente novamente.';
                console.error('Erro:', error);
            })
            .finally(() => {
                // Reativar botão
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                // Esconder mensagem após 5 segundos
                setTimeout(() => {
                    document.getElementById('messageAlert').style.display = 'none';
                }, 5000);
            });
        });

        // Atualizar validação em tempo real
        const inputs = document.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.classList.contains('is-invalid')) {
                    this.classList.remove('is-invalid');
                }
            });
        });
    </script>
    </div>
</x-layouts.app>
