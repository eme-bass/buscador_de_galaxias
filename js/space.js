const searchBtn = document.getElementById('btnBuscar');

searchBtn.addEventListener('click', () => {

    query = document.getElementById('inputBuscar').value.trim();
    const url = `https://images-api.nasa.gov/search?q=${query}`;
    const container = document.querySelector('#contenedor');

    if (query) {
        fetch(url)
            .then(response => response.json())
            .then(data => {
                container.innerHTML = '';
                const results = data.collection.items;

                if (results.length === 0) {
                    container.innerHTML = '<p class="text-center"> No se encontraron resultados </p>';
                    return;
                }

                results.forEach(item => {
                    const info = item.data[0];
                    const image = item.links ? item.links[0].href : '';
                    const description = info.description || 'Sin descripción disponible';
                    const dateFormatted = new Date(info.date_created).toLocaleDateString('es-ES');

                    console.log('Título:', info.title);
                    console.log('Descripción:', description);

                    container.innerHTML += `
                    <div class="card">
                        ${image ? `<img src="${image}" alt="${info.title}">` : ''}
                        <h3>${info.title}</h3>
                        <p class="description">${description}</p>
                        <small>📅 ${dateFormatted}</small>
                    </div>`;

                });
            })
            .catch(error => {
                container.innerHTML += `
                    <div class="card">
                        <p> No hay información disponible </p>
                    </div>`;
            })
    }
});
