
    const mobileModels = {
      apple: ["iPhone 15 Pro", "iPhone 14 pro",],
      samsung: ["Galaxy S24 Ultra", "Galaxy Z Flip 5"],
      xiaomi: ["Xiaomi 13 Pro", "Redmi Note 12"],
      oppo: ["Oppo A21", "Oppo Reno10 Pro"],
      vivo: ["Vivo X90 Pro", "Vivo V29", "Vivo Y36"]
    };

    const brandSelect = document.getElementById("brandSelect");
    const modelList = document.getElementById("modelList");
    const searchBtn = document.getElementById("searchBtn");

  
    brandSelect.onchange = function() {
      if (brandSelect.value !== "") {
        searchBtn.style.display = "block"; 
      } else {
        searchBtn.style.display = "none"; 
        modelList.innerHTML = ""; 
      }
    };

   
    searchBtn.onclick = function() {
      const brand = brandSelect.value; 
      modelList.innerHTML = "";

      if (mobileModels[brand]) {
        for (let model of mobileModels[brand]) {
          let li = document.createElement("li");
          li.textContent = model;
          modelList.appendChild(li);
        }
      }
    };