document.addEventListener("DOMContentLoaded", () => {
    const faqItems = document.querySelectorAll(".faq");
    console.log("FAQ items:", faqItems.length);
  
    faqItems.forEach((item) => {
      const pytanie = item.querySelector(".faq-pytanie");
      const odpowiedz = item.querySelector(".faq-odp");
  
      if (!pytanie || !odpowiedz) {
        console.warn("Brakuje .faq-pytanie albo .faq-odp w:", item);
        return;
      }
  
      odpowiedz.style.maxHeight = null;
  
      pytanie.addEventListener("click", () => {
        const otwarte = item.classList.contains("active");
  
    
        faqItems.forEach((i) => {
          i.classList.remove("active");
          const odp = i.querySelector(".faq-odp");
          if (odp) odp.style.maxHeight = null;
        });
  
        if (!otwarte) {
          item.classList.add("active");
          odpowiedz.style.maxHeight = odpowiedz.scrollHeight + "px";
        }
      });
    });
  });
  