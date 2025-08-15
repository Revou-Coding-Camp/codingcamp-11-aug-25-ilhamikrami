document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Welcome Text 
    const userName = prompt("Enter your name:");
    if (userName) {
        const welcomeText = document.getElementById("welcome-text");
        if (welcomeText) {
            welcomeText.textContent = `Hi ${userName}, Welcome to Our Website`;
        }
    }

    
    // 2. Toggle Hamburger Menu
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });
    }

  
    // 3. Slide Image Otomatis
    let slideIndex = 1;
    const showDivs = (n) => {
        const imgList = document.getElementsByClassName("hero-img");
        if (!imgList.length) return;

        if (n > imgList.length) slideIndex = 1;
        if (n < 1) slideIndex = imgList.length;

        for (let i = 0; i < imgList.length; i++) {
            imgList[i].style.display = "none";
        }
        imgList[slideIndex - 1].style.display = "block";
    };

    const plusDivs = (n) => {
        showDivs(slideIndex += n);
    };

    showDivs(slideIndex);
    setInterval(() => {
        plusDivs(1);
    }, 1500);

   
    // 4. Form Validation + Output
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const date = document.getElementById("date").value.trim();
            const gender = document.querySelector('input[name="gender"]:checked')?.value || "Not specified";
            const message = document.getElementById("message").value.trim();

            if (!name || !date || !gender || !message) {
                alert("Please fill all fields!");
                return;
            }

            const formOutput = document.getElementById("formOutput");
            if (formOutput) {
                formOutput.innerHTML = `
                    <h3 style="text-align: center;></h3>"><u>Form Data Submitted</u></h3>
                    <p><strong>Name :</strong> ${name}</p>
                    <p><strong>Date of Birthday :</strong> ${date}</p>
                    <p><strong>Gender :</strong> ${gender}</p>
                    <p><strong>Message :</strong> ${message}</p>
                `;
            }
        });
    }


    // 5. Fade-in Animation saat Scroll
    const fadeElements = document.querySelectorAll(".fade-in");

    const handleScrollAnimation = () => {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 50) {
                el.classList.add("show");
            }
        });
    };

    window.addEventListener("scroll", handleScrollAnimation);
    handleScrollAnimation();
});
