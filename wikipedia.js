let userinput = document.getElementById("userInput");
let divresult = document.getElementById("divresult");
let sp = document.getElementById("spinner");

function singledisp(result) {
    let {
        title,
        link,
        description
    } = result;

    let titleEl = document.createElement("a");
    titleEl.href = link;
    titleEl.target = "_blank";
    titleEl.textContent = title;
    divresult.appendChild(titleEl);

    let breakEl = document.createElement("br");
    divresult.appendChild(breakEl);

    let linkEl = document.createElement("a");
    linkEl.href = link;
    linkEl.target = "_blank";
    linkEl.textContent = link;
    divresult.appendChild(linkEl);

    let breakE2 = document.createElement("br");
    divresult.appendChild(breakE2);

    let desEl = document.createElement("p");
    desEl.textContent = description;
    divresult.appendChild(desEl);
}


function createdisp(searchResults) {
    for (let result of searchResults) {

        singledisp(result);
    }
}

function disp(event) {
    if (event.key === "Enter") {
        sp.classList.toggle("d-none");
        divresult.textContent = "";
        let uservalue = (userinput.value);


        let options = {
            method: "GET"
        };
        let url = "https://apis.ccbp.in/wiki-search?search=" + uservalue;
        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                let {
                    search_results
                } = jsonData;
                sp.classList.toggle("d-none");
                createdisp(search_results);
            })
    }


}



userinput.addEventListener("keydown", disp);