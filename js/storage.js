

export function saveData(data) {
    localStorage.setItem("datastorage", JSON.stringify(data));
}
export function getData() {
    return JSON.parse(localStorage.getItem("datastorage"));
}

export function saveville(ville){
    localStorage.setItem("ville",ville);
}

export function getville(){
   return localStorage.getItem("ville");
}