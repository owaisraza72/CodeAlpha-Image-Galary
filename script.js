
    const images = ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg"];
    const gallery = document.getElementById("gallery");
    const lightbox = document.getElementById("lightbox");
    const mainImg = document.getElementById("mainImg");
    const thumbs = document.getElementById("thumbs");

    let currentIndex = 0;

    // Render gallery
    images.forEach((src, i) => {
      gallery.innerHTML += `<img src="${src}" onclick="openLightbox(${i})">`;
      thumbs.innerHTML += `<img src="${src}" onclick="showImg(${i})" id="thumb-${i}">`;
    });

    function openLightbox(index) {
      lightbox.style.display = "flex";
      showImg(index);
    }

    function closeLightbox() {
      lightbox.style.display = "none";
    }

    function showImg(index) {
      currentIndex = index;
      mainImg.src = images[index];
      document.querySelectorAll(".thumbnails img").forEach(img => img.classList.remove("active"));            
      document.getElementById(`thumb-${index}`).classList.add("active");
    }

    function nextImg() {
      currentIndex = (currentIndex + 1) % images.length;
      showImg(currentIndex);
    }

    function prevImg() {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImg(currentIndex);
    }

