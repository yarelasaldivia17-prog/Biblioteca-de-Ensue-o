const userForm = document.getElementById('userForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const userMsg = document.getElementById('userMsg');
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

function updateUser(user){
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const index = users.findIndex(u=>u.username===user.username);
    if(index!==-1){ users[index] = user; localStorage.setItem('users',JSON.stringify(users)); }
    localStorage.setItem('currentUser', JSON.stringify(user));
    currentUser = user;
    cargarHistorias();
}

document.getElementById('registerBtn').addEventListener('click', e=>{
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    if(!username || !password) return alert('Rellena todos los campos');

    let users = JSON.parse(localStorage.getItem('users')) || [];
    if(users.find(u=>u.username===username)){ userMsg.textContent='El usuario ya existe.'; return; }

    let newUser = {username, password, premium:false, lastReward:null};
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    currentUser = newUser;
    userMsg.textContent=`Registro exitoso. Bienvenido, ${username}!`;
    userForm.reset();
    cargarHistorias();
});

document.getElementById('loginBtn').addEventListener('click', e=>{
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let user = users.find(u=>u.username===username && u.password===password);
    if(user){ updateUser(user); userMsg.textContent=`¡Bienvenido de nuevo, ${username}!`; userForm.reset(); }
    else { userMsg.textContent='Usuario o contraseña incorrectos.'; }
});

const suscribirseBtn = document.getElementById('suscribirseBtn');
const premiumMsg = document.getElementById('premiumMsg');
suscribirseBtn.addEventListener('click', ()=>{
    if(!currentUser){ premiumMsg.textContent='Debes iniciar sesión para suscribirte.'; return; }
    currentUser.premium = true;
    updateUser(currentUser);
    premiumMsg.textContent='¡Ahora eres usuario Premium!';
});

const recompensaBtn = document.getElementById('recompensaBtn');
const recompensaMsg = document.getElementById('recompensaMsg');
recompensaBtn.addEventListener('click', ()=>{
    if(!currentUser){ recompensaMsg.textContent='Debes iniciar sesión para reclamar tu recompensa.'; return; }
    const today = new Date().toDateString();
    if(currentUser.lastReward === today){ recompensaMsg.textContent='Ya has reclamado tu recompensa diaria.'; return; }

    const rewards = ['50 puntos','1 historia premium','10 monedas','1 capítulo extra'];
    const reward = rewards[Math.floor(Math.random()*rewards.length)];
    recompensaMsg.textContent=`¡Felicidades! Has recibido: ${reward}`;
    currentUser.lastReward = today;
    updateUser(currentUser);
});

const historias = [
    {titulo:'El bosque encantado', premium:false, contenido:'Una historia mágica para todos...'},
    {titulo:'El castillo secreto', premium:true, contenido:'Solo los suscriptores Premium pueden leer esto.'},
    {titulo:'Viaje a las estrellas', premium:false, contenido:'Una aventura espacial para todos.'},
    {titulo:'El diario de los sueños', premium:true, contenido:'Historia Premium exclusiva.'}
];
const historiasLista = document.getElementById('historiasLista');

function cargarHistorias(){
    historiasLista.innerHTML='';
    historias.forEach(h=>{
        const card=document.createElement('div'); card.className='historiaCard';
        const titulo=document.createElement('h3'); titulo.textContent=h.titulo;
        const contenido=document.createElement('p');
        if(h.premium){
            contenido.textContent = (currentUser && currentUser.premium) ? h.contenido : 'Contenido Premium. Suscríbete para leerlo.';
        } else { contenido.textContent=h.contenido; }
        card.appendChild(titulo); card.appendChild(contenido);
        historiasLista.appendChild(card);
    });
}

cargarHistorias();
