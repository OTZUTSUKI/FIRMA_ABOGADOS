const abogadosData = {
    1: {
        nombre: "Dr. Alejandro Mendoza",
        especialidad: "Derecho Penal",
        biografia: "Exmagistrado de la corte superior con un enfoque analítico implacable en litigación económica compleja. Lidera el área de defensas corporativas complejas.",
        estudios: "Doctorado en Ciencias Penales - Universidad Nacional Mayor de San Marcos. Máster en Compliance Penal - Universidad de Salamanca.",
        experiencia: "18 años liderando defensas penales estratégicas para directores de corporaciones multinacionales.",
        casos: "Absolución de la junta de control del Consorcio Interoceánico en el año 2024.",
        correo: "a.mendoza@firmaabogados.com",
        telefono: "+51 987 656 654"
    },
    2: {
        nombre: "Dra. Valeria Torres",
        especialidad: "Derecho Civil",
        biografia: "Especialista consumada en arbitrajes inmobiliarios de gran envergadura y reestructuraciones complejas de propiedad e intangibles.",
        estudios: "Licenciada en Derecho - Pontificia Universidad Católica del Perú. Postgrado en Responsabilidad Civil Contractual - ESAN.",
        experiencia: "15 años de trayectoria impecable litigando disputas de activos de alto valor.",
        casos: "Recuperación de activos inmobiliarios comerciales valorados en más de $5M mediante arbitraje.",
        correo: "v.torres@firmaabogados.com",
        telefono: "+51 978 654 342"
    },
    3: {
        nombre: "Dr. Sebastián Rojas",
        especialidad: "Derecho Empresarial",
        biografia: "Consultor de cabecera de holdings internacionales. Experto en procesos de fusiones, adquisiciones y blindajes comerciales globales.",
        estudios: "Abogado corporativo - Universidad de Lima. MBA Internacional - Universidad de Buenos Aires.",
        experiencia: "20 años estructurando contratos mercantiles y defensas regulatorias sectoriales.",
        casos: "Acompañamiento e ingeniería legal en la fusión del sector logístico nacional en 2025.",
        correo: "s.rojas@firmaabogados.com",
        telefono: "+51 951 234 567"
    },
    4: {
        nombre: "Dra. Camila Fernández",
        especialidad: "Derecho Familiar",
        biografia: "Encargada de la división de gestión patrimonial familiar. Experta en planificaciones sucesorias de alta confidencialidad y Family Offices.",
        estudios: "Derecho de Familia - Universidad de Piura. Máster en Mediación de Conflictos de Interés Patrimonial - Universidad de Barcelona.",
        experiencia: "12 años mitigando conflictos y organizando transiciones hereditarias corporativas.",
        casos: "Estructuración exitosa del protocolo familiar del Grupo Automotriz del Sur.",
        correo: "c.fernandez@firmaabogados.com",
        telefono: "+51 964 456 324"
    },
    5: {
        nombre: "Dr. Ricardo Salazar",
        especialidad: "Derecho Laboral",
        biografia: "Experto en negociaciones colectivas de alta fricción, planeamiento salarial estratégico y auditorías preventivas frente a entes fiscalizadores.",
        estudios: "Abogado - Universidad de San Martín de Porres. Especialización en Litigación Laboral Oral - Universidad de Zaragoza.",
        experiencia: "16 años protegiendo las planillas y reduciendo contingencias de empresas mineras y retail.",
        casos: "Reducción del 90% de contingencias de sobrecostos laborales de una importante cadena comercial.",
        correo: "r.salazar@firmaabogados.com",
        telefono: "+51 967 324 234"
    },
    6: {
        nombre: "Dra. Andrea Castillo",
        especialidad: "Derecho Corporativo",
        biografia: "Especialista en estructuración financiera, operaciones de capital de riesgo y defensa estratégica frente a organismos reguladores gubernamentales.",
        estudios: "Derecho Corporativo - Universidad del Pacífico. Master of Laws (LL.M.) - Georgetown University.",
        experiencia: "14 años asesorando a fondos de inversión y empresas tecnológicas en expansión regional.",
        casos: "Estructuración legal del levantamiento de capital Serie B para Fintech líder en Sudamérica.",
        correo: "a.castillo@firmaabogados.com",
        telefono: "+51 987 6784 987"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. LOADER DE INICIO
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.classList.add("hidden");
    }, 1200);

    // 2. NAVBAR DINÁMICA & SCROLL SUAVE ACCESIBLE
    const navbar = document.getElementById("navbar");
    const sections = document.querySelectorAll("section, header");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        // Efecto scroll navbar
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Active State Link al hacer scroll
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    // Menú móvil Toggle
    const mobileMenuBtn = document.getElementById("mobile-menu");
    const navMenu = document.querySelector(".nav-menu");

    mobileMenuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        mobileMenuBtn.classList.toggle("open");
    });

    // Cerrar menú al dar click a enlaces
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            mobileMenuBtn.classList.remove("open");
        });
    });


    // 3. MODAL PREMIUM DE ABOGADOS
    const modal = document.getElementById("abogado-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalContent = document.getElementById("modal-body-content");
    const perfilButtons = document.querySelectorAll(".btn-perfil, .abogado-card");

    perfilButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            e.stopPropagation(); // Evita doble disparo en la card
            const id = button.getAttribute("data-abogado");
            if (id && abogadosData[id]) {
                const data = abogadosData[id];
                
                // Inyectar HTML Premium dentro del cuerpo del modal
                modalContent.innerHTML = `
                    <div class="modal-profile-header">
                        <div class="modal-profile-avatar"><i class="fa-solid fa-user-tie"></i></div>
                        <div class="modal-profile-title">
                            <h2>${data.nombre}</h2>
                            <p class="esp">${data.especialidad}</p>
                        </div>
                    </div>
                    <div class="modal-info-section">
                        <h4>Trayectoria Profesional</h4>
                        <p>${data.biografia}</p>
                    </div>
                    <div class="modal-info-section">
                        <h4>Estudios Académicos</h4>
                        <p>${data.estudios}</p>
                    </div>
                    <div class="modal-info-section">
                        <h4>Experiencia Clave</h4>
                        <p>${data.experiencia}</p>
                    </div>
                    <div class="modal-info-section">
                        <h4>Casos Destacados</h4>
                        <p><strong>${data.casos}</strong></p>
                    </div>
                    <div class="modal-contact-row">
                        <p><strong>M:</strong> ${data.correo}</p>
                        <p><strong>T:</strong> ${data.telefono}</p>
                    </div>
                    <div style="margin-top: 20px;">
                        <a href="https://wa.me/51930736643?text=Deseo%20separar%20una%20consulta%20con%20el%20${encodeURIComponent(data.nombre)}" target="_blank" class="btn-wsp-modal">
                            <i class="fa-brands fa-whatsapp"></i> Contactar Vía WhatsApp
                        </a>
                    </div>
                `;
                modal.classList.add("open");
                document.body.style.overflow = "hidden"; // Desactivar scroll del fondo
            }
        });
    });

    const closeModal = () => {
        modal.classList.remove("open");
        document.body.style.overflow = "initial";
    };

    modalCloseBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if(e.target === modal) closeModal();
    });


    // 4. CONTADORES ANIMADOS CON INTERSECTION OBSERVER
    const statNumbers = document.querySelectorAll(".stat-number");
    
    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute("data-target"));
                let count = 0;
                const speed = target / 50; // Ajuste de velocidad constante

                const updateCount = () => {
                    count += speed;
                    if(count < target) {
                        entry.target.innerText = Math.ceil(count);
                        setTimeout(updateCount, 20);
                    } else {
                        entry.target.innerText = target + (entry.target.innerText.includes('%') || entry.target.parentElement.innerHTML.includes('%') ? '' : '+');
                        if(target === 98) entry.target.innerText = "98%"; // Corrección específica para el porcentaje
                    }
                };
                updateCount();
                observer.unobserve(entry.target); // Animación se ejecuta una única vez
            }
        });
    };

    const statsObserver = new IntersectionObserver(animateCounters, { threshold: 0.5 });
    statNumbers.forEach(num => statsObserver.observe(num));


    // 5. SLIDER DE TESTIMONIOS
    const slides = document.querySelectorAll(".testimonio-slide");
    const dots = document.querySelectorAll(".dot");
    let currentSlide = 0;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));
        
        slides[index].classList.add("active");
        dots[index].classList.add("active");
        
        const slider = document.getElementById("slider");
        slider.style.transform = `translateX(-${index * 100}%)`;
    };

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            currentSlide = parseInt(dot.getAttribute("data-index"));
            showSlide(currentSlide);
        });
    });

    // Auto rotación del slider cada 5 segundos
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);


    // 6. VALIDACIÓN DE FORMULARIO DE CONTACTO PREMIUM
    const form = document.getElementById("contact-form");
    const toast = document.getElementById("toast");

    const showToast = (message, duration = 4000) => {
        toast.innerText = message;
        toast.classList.add("show");
        setTimeout(() => {
            toast.classList.remove("show");
        }, duration);
    };

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Elementos de entrada
        const nombre = document.getElementById("nombre");
        const correo = document.getElementById("correo");
        const telefono = document.getElementById("telefono");
        const asunto = document.getElementById("asunto");
        const mensaje = document.getElementById("mensaje");

        let isValid = true;

        // Limpiar estados previos
        document.querySelectorAll(".form-group").forEach(g => g.classList.remove("invalid"));
        document.querySelectorAll(".error-msg").forEach(m => m.style.display = "none");

        // Reglas de Validación
        if(nombre.value.trim().length < 3) {
            nombre.parentElement.classList.add("invalid");
            document.getElementById("err-nombre").style.display = "block";
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailPattern.test(correo.value.trim())) {
            correo.parentElement.classList.add("invalid");
            document.getElementById("err-correo").style.display = "block";
            isValid = false;
        }

        const phonePattern = /^\d{7,}$/; // mínimo 7 dígitos numéricos
        if(!phonePattern.test(telefono.value.trim())) {
            telefono.parentElement.classList.add("invalid");
            document.getElementById("err-telefono").style.display = "block";
            isValid = false;
        }

        if(asunto.value.trim() === "") {
            asunto.parentElement.classList.add("invalid");
            document.getElementById("err-asunto").style.display = "block";
            isValid = false;
        }

        if(mensaje.value.trim().length < 10) {
            mensaje.parentElement.classList.add("invalid");
            document.getElementById("err-mensaje").style.display = "block";
            isValid = false;
        }

        // Si es válido, simular envío de datos corporativos
        if(isValid) {
            showToast("✓ Solicitud legal enviada. Un analista corporativo se comunicará en breve.");
            form.reset();
        } else {
            showToast("⚠ Por favor revise los campos obligatorios en rojo.");
        }
    });


    // 7. BOTÓN VOLVER ARRIBA
    const scrollTopBtn = document.getElementById("scroll-top-btn");

    window.addEventListener("scroll", () => {
        if(window.scrollY > 400) {
            scrollTopBtn.classList.add("visible");
        } else {
            scrollTopBtn.classList.remove("visible");
        }
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});