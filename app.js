/* ====================================== */
/* SECCIONES */
/* ====================================== */

const btnDashboard =
document.getElementById(
"btnDashboard"
);

const btnCalendario =
document.getElementById(
"btnCalendario"
);

const btnMarketing =
document.getElementById(
"btnMarketing"
);

const btnProductos =
document.getElementById(
"btnProductos"
);

const dashboardSection =
document.getElementById(
"dashboardSection"
);

const calendarioSection =
document.getElementById(
"calendarioSection"
);

const marketingSection =
document.getElementById(
"marketingSection"
);

const productosSection =
document.getElementById(
"productosSection"
);

/* ====================================== */
/* MOSTRAR SECCIONES */
/* ====================================== */

function ocultarTodo(){

dashboardSection.style.display =
"none";

calendarioSection.style.display =
"none";

marketingSection.style.display =
"none";

productosSection.style.display =
"none";

}

function activarBoton(btn){

document
.querySelectorAll(".menu-btn")
.forEach(b=>{

b.classList.remove(
"active"
);

});

btn.classList.add(
"active"
);

}

/* DASHBOARD */

btnDashboard.addEventListener(
"click",
()=>{

ocultarTodo();

dashboardSection.style.display =
"block";

activarBoton(
btnDashboard
);

}
);

/* CALENDARIO */

btnCalendario.addEventListener(
"click",
()=>{

ocultarTodo();

calendarioSection.style.display =
"block";

activarBoton(
btnCalendario
);

}
);

/* MARKETING */

btnMarketing.addEventListener(
"click",
()=>{

ocultarTodo();

marketingSection.style.display =
"block";

activarBoton(
btnMarketing
);

}
);

/* PRODUCTOS */

btnProductos.addEventListener(
"click",
()=>{

ocultarTodo();

productosSection.style.display =
"block";

activarBoton(
btnProductos
);

}
);

/* ====================================== */
/* MODAL */
/* ====================================== */

const modal =
document.getElementById(
"modalOverlay"
);

const openModalBtn =
document.getElementById(
"openModalBtn"
);

const openModalBtn2 =
document.getElementById(
"openModalBtn2"
);

const agregarEventoBtn =
document.getElementById(
"agregarEventoBtn"
);

const closeModal =
document.getElementById(
"closeModal"
);

/* ABRIR */

function abrirModal(){

modal.style.display =
"flex";

}

openModalBtn.addEventListener(
"click",
abrirModal
);

openModalBtn2.addEventListener(
"click",
abrirModal
);

agregarEventoBtn.addEventListener(
"click",
abrirModal
);

/* CERRAR */

closeModal.addEventListener(
"click",
()=>{

modal.style.display =
"none";

}
);

/* ====================================== */
/* TOAST */
/* ====================================== */

const toast =
document.getElementById(
"toast"
);

function mostrarToast(){

toast.classList.add(
"show-toast"
);

setTimeout(()=>{

toast.classList.remove(
"show-toast"
);

},2500);

}

/* ====================================== */
/* TABLA */
/* ====================================== */

const guardarTrabajo =
document.getElementById(
"guardarTrabajo"
);

const tablaTrabajos =
document.getElementById(
"tablaTrabajos"
);

const clienteInput =
document.getElementById(
"clienteInput"
);

const trabajoInput =
document.getElementById(
"trabajoInput"
);

const fechaInput =
document.getElementById(
"fechaInput"
);

const estadoInput =
document.getElementById(
"estadoInput"
);

const trabajosTotal =
document.getElementById(
"trabajosTotal"
);

let contador = 0;

/* ====================================== */
/* CALENDARIO */
/* ====================================== */

const calendarGrid =
document.getElementById(
"calendarGrid"
);

const calendarTitle =
document.getElementById(
"calendarTitle"
);

const prevMonth =
document.getElementById(
"prevMonth"
);

const nextMonth =
document.getElementById(
"nextMonth"
);

let currentDate =
new Date();

let eventos = [];

/* ====================================== */
/* RENDER CALENDARIO */
/* ====================================== */

function renderCalendar(){

calendarGrid.innerHTML = "";

const year =
currentDate.getFullYear();

const month =
currentDate.getMonth();

const firstDay =
new Date(year,month,1);

const lastDay =
new Date(year,month + 1,0);

const totalDays =
lastDay.getDate();

const meses = [

"Enero",
"Febrero",
"Marzo",
"Abril",
"Mayo",
"Junio",
"Julio",
"Agosto",
"Septiembre",
"Octubre",
"Noviembre",
"Diciembre"

];

calendarTitle.textContent =

`${meses[month]} ${year}`;

/* ESPACIOS */

let startDay =
firstDay.getDay();

if(startDay === 0){

startDay = 7;

}

for(let i=1;i<startDay;i++){

const empty =
document.createElement(
"div"
);

empty.classList.add(
"empty-day"
);

calendarGrid.appendChild(
empty
);

}

/* DIAS */

for(let day=1;day<=totalDays;day++){

const dayBox =
document.createElement(
"div"
);

dayBox.classList.add(
"calendar-day"
);

const fechaCompleta =

`${year}-${String(month+1)
.padStart(2,"0")}-${String(day)
.padStart(2,"0")}`;

/* EVENTOS */

const eventosDelDia =

eventos.filter(e=>
e.fecha === fechaCompleta
);

let eventosHTML = "";

if(eventosDelDia.length > 0){

eventosDelDia.forEach((evento,index)=>{

eventosHTML += `

<div class="evento-item">

<p class="evento-title">

${evento.trabajo}

</p>

<div class="evento-buttons">

<button
class="evento-edit"
onclick="editarEvento(${index},'${fechaCompleta}')">

<i class="fas fa-pen"></i>

</button>

<button
class="evento-delete"
onclick="eliminarEvento(${index},'${fechaCompleta}')">

<i class="fas fa-trash"></i>

</button>

</div>

</div>

`;

});

}else{

eventosHTML =

`<span class="sin-eventos">
Sin eventos
</span>`;

}

dayBox.innerHTML = `

<div class="calendar-number">

${day}

</div>

<div class="calendar-events">

${eventosHTML}

</div>

`;

calendarGrid.appendChild(
dayBox
);

}

}

/* ====================================== */
/* CAMBIAR MES */
/* ====================================== */

prevMonth.addEventListener(
"click",
()=>{

currentDate.setMonth(
currentDate.getMonth()-1
);

renderCalendar();

}
);

nextMonth.addEventListener(
"click",
()=>{

currentDate.setMonth(
currentDate.getMonth()+1
);

renderCalendar();

}
);

/* ====================================== */
/* GUARDAR TRABAJO */
/* ====================================== */

guardarTrabajo.addEventListener(
"click",
()=>{

const cliente =
clienteInput.value.trim();

const trabajo =
trabajoInput.value.trim();

const fecha =
fechaInput.value;

const estado =
estadoInput.value;

if(

cliente === "" ||
trabajo === "" ||
fecha === ""

){

alert(
"Completa todos los campos"
);

return;

}

/* GUARDAR EVENTO */

eventos.push({

cliente,
trabajo,
fecha,
estado

});

/* CONTADOR */

contador++;

trabajosTotal.textContent =
contador;

/* TABLA */

const fila =
document.createElement(
"tr"
);

fila.innerHTML = `

<td>${cliente}</td>

<td>${trabajo}</td>

<td>${estado}</td>

<td>${fecha}</td>

<td>

<button class="edit-btn">

Editar

</button>

<button class="delete-btn">

Eliminar

</button>

</td>

`;

tablaTrabajos.appendChild(
fila
);

/* EDITAR */

const editBtn =
fila.querySelector(
".edit-btn"
);

editBtn.addEventListener(
"click",
()=>{

clienteInput.value =
cliente;

trabajoInput.value =
trabajo;

fechaInput.value =
fecha;

estadoInput.value =
estado;

fila.remove();

modal.style.display =
"flex";

}
);

/* ELIMINAR */

const deleteBtn =
fila.querySelector(
".delete-btn"
);

deleteBtn.addEventListener(
"click",
()=>{

fila.remove();

contador--;

trabajosTotal.textContent =
contador;

}
);

/* ACTUALIZAR */

renderCalendar();

/* LIMPIAR */

clienteInput.value = "";
trabajoInput.value = "";
fechaInput.value = "";

modal.style.display =
"none";

mostrarToast();

}
);

/* ====================================== */
/* ELIMINAR EVENTO */
/* ====================================== */

function eliminarEvento(index,fecha){

const eventosFiltrados =

eventos.filter(e=>
e.fecha === fecha
);

const eventoEliminar =
eventosFiltrados[index];

eventos = eventos.filter(e=>
e !== eventoEliminar
);

renderCalendar();

}

/* ====================================== */
/* EDITAR EVENTO */
/* ====================================== */

function editarEvento(index,fecha){

const eventosFiltrados =

eventos.filter(e=>
e.fecha === fecha
);

const eventoEditar =
eventosFiltrados[index];

clienteInput.value =
eventoEditar.cliente;

trabajoInput.value =
eventoEditar.trabajo;

fechaInput.value =
eventoEditar.fecha;

estadoInput.value =
eventoEditar.estado;

/* ELIMINAR TEMPORAL */

eventos = eventos.filter(e=>
e !== eventoEditar
);

renderCalendar();

modal.style.display =
"flex";

}

/* ====================================== */
/* CHART VENTAS */
/* ====================================== */

const ventasChart =
document.getElementById(
"ventasChart"
);

new Chart(ventasChart,{

type:"line",

data:{

labels:[

"Ene",
"Feb",
"Mar",
"Abr",
"May",
"Jun",
"Jul"

],

datasets:[{

label:"Ventas",

data:[

1200,
1900,
1500,
2600,
4200,
3900,
5200

],

borderColor:"#ff0055",

backgroundColor:
"rgba(255,0,85,.15)",

fill:true,

tension:.4,

pointRadius:6,

pointBackgroundColor:
"#ff0055",

borderWidth:4

}]

},

options:{

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{

labels:{
color:"#fff"
}

}

},

scales:{

x:{

ticks:{
color:"#888"
},

grid:{
color:"rgba(255,255,255,.05)"
}

},

y:{

ticks:{
color:"#888"
},

grid:{
color:"rgba(255,255,255,.05)"
}

}

}

}

});

/* ====================================== */
/* DONUT CHART */
/* ====================================== */

const conversionChart =
document.getElementById(
"conversionChart"
);

new Chart(conversionChart,{

type:"doughnut",

data:{

labels:[

"Ventas",
"Marketing"

],

datasets:[{

data:[92,8],

backgroundColor:[

"#ff0055",
"#ff3b7a"

],

borderWidth:0

}]

},

options:{

plugins:{

legend:{

labels:{
color:"#fff"
}

}

}

}

});

/* ====================================== */
/* INICIAR */
/* ====================================== */

renderCalendar();