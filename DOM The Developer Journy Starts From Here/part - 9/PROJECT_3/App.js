let btn = document.querySelector('button')
let count = 0
btn.addEventListener('click', () => {
    count++
    let box = document.querySelector('div') // ACESS
    switch (count) {
        case 1:
            let h1_1 = document.createElement('h1');
            h1_1.innerText = 'K';
            h1_1.style.color = "red"
            box.appendChild(h1_1); // APPEND AND DISPLAY
            break;
        case 2:
            let h1_2 = document.createElement('h1'); // NEW FRESH H1
            h1_2.innerText = 'R';
            h1_2.style.color = "purple"
            box.appendChild(h1_2);
            break;
        case 3:
            let h1_3 = document.createElement('h1');
            h1_3.innerText = 'I';
            h1_3.style.color = "pink"
            box.appendChild(h1_3);
            break;
        case 4:
            let h1_4 = document.createElement('h1');
            h1_4.innerText = 'S';
            h1_4.style.color = "blacl"
            box.appendChild(h1_4);
            break;
        case 5:
            let h1_5 = document.createElement('h1');
            h1_5.innerText = 'H';
            h1_5.style.color = "orange"
            box.appendChild(h1_5);
            break;
        case 6:
            let h1_6 = document.createElement('h1');
            h1_6.innerText = 'N';
            h1_6.style.color = "green"
            box.appendChild(h1_6);
            break;
        case 7:
            let h1_7 = document.createElement('h1');
            h1_7.innerText = 'A';
            h1_7.style.color = "blue"
            box.appendChild(h1_7);
            break;
    }
})