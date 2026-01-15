// CAROUSEL
const track = document.getElementById('track');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

const images = [
    "https://scontent.fiba2-2.fna.fbcdn.net/v/t39.30808-6/494020542_2482241488796128_6252151168645345055_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF3JvDBG_dOjmd_tjXArskv8nfgvm-kba3yd-C-b6RtrX8fZvCi4w0p9noaLbRVUf1AXGHVxhe3_vMKio9o-qf7&_nc_ohc=Xz6FEro1q-4Q7kNvwGgAqbO&_nc_oc=AdmCbTg7bUuujHzJyvuwxN3ZjbxojuJcF0YiePjfNdZ8hHV5-UjCyQO26oihjBRHnuk&_nc_zt=23&_nc_ht=scontent.fiba2-2.fna&_nc_gid=Ezw9l-vgiBxZRc_g7CPx_g&oh=00_AfqfPHKbzv5PSqpS_rdUU03V7di6HIvUQNb7GkyJNVurSw&oe=6966D8AB",
    "https://tfpharmacyonline.com/wp-content/uploads/2024/12/ALBEN.jpeg",
    "https://pharmabay.ng/wp-content/uploads/2023/08/WhatsApp-Image-2023-08-07-at-14.30.01-2.jpg"
]

images.forEach((url) => {
  const img = document.createElement('img');
  img.src = url;
  img.alt = "Carousel Image";
  img.loading = "lazy";
  track.appendChild(img);
});

nextBtn.addEventListener('click', () => {
    scrollRight()
});

prevBtn.addEventListener('click', () => {
  const isAtStart = track.scrollLeft <= 1;

  if (isAtStart) {
    track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
  } else {
    track.scrollBy({ left: -track.offsetWidth, behavior: 'smooth' });
  }
});

function scrollRight() {
  // Use a 1px buffer to account for browser rounding errors
  const isAtEnd = track.scrollLeft + track.offsetWidth >= track.scrollWidth - 1;
  
  if (isAtEnd) {
    track.scrollTo({ left: 0, behavior: 'smooth' });
  } else {
    track.scrollBy({ left: track.offsetWidth, behavior: 'smooth' });
  }
}

const intervalId = setInterval(scrollRight, 5000);

let el = document.querySelector('.navbar');
while (el) {
  const overflow = getComputedStyle(el).overflow;
  if (overflow !== 'visible') console.log(el, overflow);
  el = el.parentElement;
}


// PRODUCTS
const products = [
    ["ALBEN SUSP 200MG/5ML* 10ML", "an anti-parasitic suspension used to treat a variety of parasitic infections. It is effective against roundworm, hookworm, and other intestinal parasites, offering fast relief.", "https://tfpharmacyonline.com/wp-content/uploads/2024/12/ALBEN.jpeg"],
    ["Alben 10 ml Oral Suspension", "", "https://cdn.osudpotro.com/medicine/alben-oral-suspension-10ml-1629623166495.webp"],
    ["Fanetha Anti-Malarial", "", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF8c3BVVBtBkp05DgjGaqeLO-gImtsEelJLQ&s"],
    ["Alben Tetracycline capsules 250mg", "", "https://allschoolabs.com/wp-content/uploads/2024/03/37113-scaled-1.jpg"]
]