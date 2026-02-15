// Función para enviar calificaciones a Discord
function sendRatingToDiscord(ratingData) {
    const webhookUrl = 'https://discord.com/api/webhooks/1472352003324645446/p0Bz-XS3Jk90YbvURa3nw95qRS1nNuDF4LSmHQX9czpHj4UisSLBxiwSSG2OYg69AGDL';
    
    const embed = {
        title: '⭐ Nueva Calificación de Servicio',
        description: `**Cliente:** ${ratingData.clientName}\n**Mecánico:** ${ratingData.mechanicName}\n**Servicio:** ${ratingData.serviceType}\n**Calificación:** ${ratingData.rating}/5 Estrellas\n**Comentarios:** ${ratingData.comments || 'Sin comentarios'}\n**Recomienda:** ${ratingData.recommend}`,
        color: ratingData.rating >= 4 ? 0x00ff00 : ratingData.rating >= 3 ? 0xffaa00 : ratingData.rating >= 2 ? 0xffaa00 : 0xff6600,
        timestamp: new Date().toISOString(),
        footer: {
            text: 'Mecánico RP ChileVerse - Sistema de Calificaciones'
        }
    };

    const payload = {
        username: 'Sistema de Calificaciones',
        avatar_url: 'https://i.imgur.com/your-logo.png',
        content: '@here Nueva calificación recibida',
        embeds: [embed]
    };

    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (response.ok) {
            showSuccessMessage('¡Calificación enviada con éxito! Gracias por tu opinión.');
            document.getElementById('ratingForm').reset();
            resetStars();
        } else {
            showErrorMessage('Error al enviar la calificación. Por favor intenta nuevamente.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showErrorMessage('Error de conexión. Por favor intenta más tarde.');
    });
}

// Función para manejar las estrellas de calificación
function initStarRating() {
    const stars = document.querySelectorAll('.star');
    const ratingInput = document.getElementById('ratingValue');
    let currentRating = 0;

    stars.forEach(star => {
        star.addEventListener('click', function() {
            currentRating = parseInt(this.dataset.rating);
            ratingInput.value = currentRating;
            updateStars(currentRating);
        });

        star.addEventListener('mouseenter', function() {
            const hoverRating = parseInt(this.dataset.rating);
            updateStars(hoverRating);
        });
    });

    document.getElementById('starRating').addEventListener('mouseleave', function() {
        updateStars(currentRating);
    });
}

function updateStars(rating) {
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function resetStars() {
    updateStars(0);
    document.getElementById('ratingValue').value = 0;
}

// Función para enviar postulaciones a Discord
function sendApplicationToDiscord(applicationData) {
    const webhookUrl = 'https://discord.com/api/webhooks/1472304105723793631/_ffmSzmeGhmda3j4FtEeI_Qh0IEwJaM66TiVL3zPvk7qTGj-zXDbAYbe6njlL4_EdlsP';
    
    const embed = {
        title: '👨‍🔧 Nueva Postulación de Mecánico',
        description: `**Nombre:** ${applicationData.name}\n**Edad:** ${applicationData.age} años\n**Discord:** ${applicationData.discord}\n**Experiencia:** ${applicationData.experience} años\n**Especialidad:** ${applicationData.specialty}\n**Disponibilidad:** ${applicationData.availability}\n**Herramientas Propias:** ${applicationData.hasTools ? 'Sí' : 'No'}\n**Taller Propio:** ${applicationData.hasGarage ? 'Sí' : 'No'}\n**Motivación:** ${applicationData.motivation}\n**Experiencia Roleplay:** ${applicationData.roleplayExperience}`,
        color: 0x0052A4,
        timestamp: new Date().toISOString(),
        footer: {
            text: 'Mecánico RP ChileVerse - Sistema de Postulaciones'
        }
    };

    const payload = {
        username: 'Sistema de Postulaciones',
        avatar_url: 'https://i.imgur.com/your-logo.png',
        content: '@here Nueva postulación de mecánico recibida',
        embeds: [embed]
    };

    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (response.ok) {
            showSuccessMessage('¡Postulación enviada con éxito! Te contactaremos pronto.');
            document.getElementById('applicationForm').reset();
        } else {
            showErrorMessage('Error al enviar la postulación. Por favor intenta nuevamente.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showErrorMessage('Error de conexión. Por favor intenta más tarde.');
    });
}

// Función para enviar solicitudes de servicio a Discord
function sendServiceRequestToDiscord(serviceData) {
    const webhookUrl = 'https://discord.com/api/webhooks/1472297939224363020/n6MBgtGpHJidw9Zp-lfUy8mwdie1p-BrAn7HNvl83tbaXz_LPGLxANT2tW00tsajIqpQ';
    
    const embed = {
        title: '🔧 Nueva Solicitud de Servicio',
        description: `**Nombre:** ${serviceData.name}\n**Discord:** ${serviceData.discord}\n**Tipo de Servicio:** ${serviceData.serviceType}\n**Ubicación:** ${serviceData.location}\n**Descripción:** ${serviceData.description}\n**Vehículo:** ${serviceData.vehicle || 'No especificado'}\n**Urgencia:** ${serviceData.urgency}`,
        color: 0x0052A4,
        timestamp: new Date().toISOString(),
        footer: {
            text: 'Mecánico RP ChileVerse - Sistema de Solicitudes'
        }
    };

    const payload = {
        username: 'Sistema de Solicitudes',
        avatar_url: 'https://i.imgur.com/your-logo.png',
        content: '@here Nueva solicitud de servicio recibida',
        embeds: [embed]
    };

    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (response.ok) {
            showSuccessMessage('¡Solicitud enviada con éxito! Te contactaremos pronto.');
            document.getElementById('serviceForm').reset();
        } else {
            showErrorMessage('Error al enviar la solicitud. Por favor intenta nuevamente.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showErrorMessage('Error de conexión. Por favor intenta más tarde.');
    });
}

// Funciones de mensajes
function showSuccessMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x';
    alertDiv.style.cssText = 'position: fixed; top: 20px; left: 50%; transform: translateX(-50%); z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

function showErrorMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x';
    alertDiv.style.cssText = 'position: fixed; top: 20px; left: 50%; transform: translateX(-50%); z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Manejo del formulario de calificación
document.addEventListener('DOMContentLoaded', function() {
    const ratingForm = document.getElementById('ratingForm');
    if (ratingForm) {
        initStarRating();
        
        ratingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const ratingData = {
                clientName: formData.get('clientName'),
                mechanicName: formData.get('mechanicName'),
                serviceType: formData.get('serviceType'),
                rating: formData.get('rating'),
                comments: formData.get('comments'),
                recommend: formData.get('recommend')
            };
            
            sendRatingToDiscord(ratingData);
        });
    }
});

// Manejo del formulario de postulación
document.addEventListener('DOMContentLoaded', function() {
    const applicationForm = document.getElementById('applicationForm');
    if (applicationForm) {
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const applicationData = {
                name: formData.get('name'),
                age: formData.get('age'),
                discord: formData.get('discord'),
                experience: formData.get('experience'),
                specialty: formData.get('specialty'),
                availability: formData.get('availability'),
                hasTools: formData.get('hasTools') === 'on',
                hasGarage: formData.get('hasGarage') === 'on',
                motivation: formData.get('motivation'),
                roleplayExperience: formData.get('roleplayExperience')
            };
            
            sendApplicationToDiscord(applicationData);
        });
    }
});

// Manejo del formulario de solicitud de servicio
document.addEventListener('DOMContentLoaded', function() {
    const serviceForm = document.getElementById('serviceForm');
    if (serviceForm) {
        serviceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const serviceData = {
                name: formData.get('name'),
                discord: formData.get('discord'),
                serviceType: formData.get('serviceType'),
                location: formData.get('location'),
                description: formData.get('description'),
                vehicle: formData.get('vehicle'),
                urgency: formData.get('urgency')
            };
            
            sendServiceRequestToDiscord(serviceData);
        });
    }
});
