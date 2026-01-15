// CAROUSEL
const track = document.getElementById('track');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

const images = [
    "https://scontent.fabb1-2.fna.fbcdn.net/v/t39.30808-6/494020542_2482241488796128_6252151168645345055_n.jpg?stp=dst-jpg_s720x720_tt6&_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF3JvDBG_dOjmd_tjXArskv8nfgvm-kba3yd-C-b6RtrX8fZvCi4w0p9noaLbRVUf1AXGHVxhe3_vMKio9o-qf7&_nc_ohc=76O8V0VwTCIQ7kNvwGRiXv8&_nc_oc=Adm9nj5-kz-amtH0btpdcMSPrj527MQWvhjyJdtZGYUPQ2sk1TGdAjmkR9nSkbVl9j8&_nc_zt=23&_nc_ht=scontent.fabb1-2.fna&_nc_gid=QrsSVy8LPcQMLEryx6PLiA&oh=00_AfookNhuNcjHI8R4DApbFCASd7YNz75syexSp5ubXVEbRg&oe=696EC1AB",
    "https://scontent.fabb1-1.fna.fbcdn.net/v/t39.30808-6/459126392_2281632942190318_6314310676415819808_n.png?_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHyoynjMziD_ypptMo1lqIqudp9LGyjWi-52n0sbKNaL2ZHh8pje6qck902MuiaxpwxAFD-llBoyDR3quDpTtkJ&_nc_ohc=rCAqm-fn0h8Q7kNvwHt4R4w&_nc_oc=Adna74FxPDOfwuHAVu_Iw6XiOXAXq7NzhJ7QJHAyrTK6WK7qAlnOtreWSO3DQY-HecA&_nc_zt=23&_nc_ht=scontent.fabb1-1.fna&_nc_gid=A4JGGMVl0OB-0uNNo0GZUQ&oh=00_AfrAwJGzKq3SHh6PYuAatu1eymiOxsrLPNr4y2M1gm0TeQ&oe=696EE78D",
    "https://scontent.fabb1-2.fna.fbcdn.net/v/t39.30808-6/459163378_2281632945523651_2359045214512052763_n.png?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGls2G1yxnY_IrPLqwW69LHTXSqit-mbiZNdKqK36ZuJmVEsdO2UFeN1iVMmKknCFELtpwGiI7nb3t3KEL3gYqf&_nc_ohc=K-gP_lzM8lIQ7kNvwHaCv-C&_nc_oc=Adk7lbBOPFWCIMLvfjz58IIHCxGRf8pDC9habK_hrZ9dZl3nGpQt0BUsI-ehebe5JCs&_nc_zt=23&_nc_ht=scontent.fabb1-2.fna&_nc_gid=X2z-0oFYQrXX-eltlRp4oQ&oh=00_AfpuEhkWQhCc2g_va6t9VyPLcle_UFD88LAnxXph83jP-A&oe=696EEF1B"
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