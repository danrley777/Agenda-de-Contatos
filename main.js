function addContact() {
    const nome = document.getElementById('nameInput').value;
    const phone = document.getElementById('phoneInput').value;

    if (nome && phone) {
        const tabela = document.getElementById('tabela');
        const linha = tabela.insertRow();
        const celulaNome = linha.insertCell(0);
        const celulaPhone = linha.insertCell(1);

        celulaNome.innerHTML = nome;
        celulaPhone.innerHTML = phone;

        document.getElementById('nomeInput').value = '';
        document.getElementById('phoneInput').value = '';
    }
}