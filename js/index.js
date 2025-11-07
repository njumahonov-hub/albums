const elbox= document.querySelector(".box")


async function albums() {
    

    const request = await fetch('https://jsonplaceholder.typicode.com/albums')
    const data = await request.json()


    data.forEach(el => {
        const html = `
        <article>
        <h2>id:${el.id}</h2>
        <h2>title:${el.title}</h2>
        </article>`
        
        elbox.insertAdjacentHTML("beforeend",html)
    });
}

albums()