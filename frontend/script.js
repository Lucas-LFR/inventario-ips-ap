document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab-button');
    const contents = document.querySelectorAll('.tab-content');
    const ipForm = document.getElementById('ipForm');
    const ipTableBody = document.querySelector('#ipTable tbody');
    const searchBar = document.getElementById('searchBar');

    // Função para alternar as abas
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const target = tab.getAttribute('data-tab');
            document.getElementById(target).classList.add('active');

            if (target === 'inventario') {
                fetchIps();
            }
        });
    });

    // Função para buscar os dados da API e preencher a tabela
    async function fetchIps() {
        try {
            const response = await fetch('http://localhost:3000/api/ips');
            const ips = await response.json();
            renderTable(ips);
        } catch (error) {
            console.error('Erro ao buscar dados:', error);
        }
    }

    // Função para renderizar a tabela
    function renderTable(ips) {
        ipTableBody.innerHTML = '';
        ips.forEach(ip => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${ip.ip}</td>
                <td>${ip.equipamento}</td>
                <td>${ip.modelo}</td>
                <td>${ip.localizacao}</td>
                <td>${ip.setor}</td>
            `;
            ipTableBody.appendChild(row);
        });
    }

    // Envio do formulário
    ipForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(ipForm);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('http://localhost:3000/api/ips', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            const result = await response.json();
            if (response.ok) {
                alert(result.message);
                ipForm.reset();
            } else {
                alert('Erro ao cadastrar: ' + result.error);
            }
        } catch (error) {
            console.error('Erro de rede:', error);
            alert('Erro de conexão com o servidor.');
        }
    });

    // Funcionalidade de pesquisa
    searchBar.addEventListener('keyup', async (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const response = await fetch('http://localhost:3000/api/ips');
        const ips = await response.json();
        const filteredIps = ips.filter(ip => 
            ip.ip.toLowerCase().includes(searchTerm) ||
            ip.equipamento.toLowerCase().includes(searchTerm) ||
            ip.modelo.toLowerCase().includes(searchTerm) ||
            ip.localizacao.toLowerCase().includes(searchTerm)||
            ip.setor.toLowerCase().includes(searchTerm)
        );
        renderTable(filteredIps);
    });
});